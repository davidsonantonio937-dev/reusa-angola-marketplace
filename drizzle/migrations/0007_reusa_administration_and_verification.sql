CREATE TABLE public.account_controls (
 user_id uuid PRIMARY KEY REFERENCES public.profiles(id),
 status text NOT NULL DEFAULT 'active', reason text NOT NULL DEFAULT '', suspended_until timestamptz,
 chat_limited boolean NOT NULL DEFAULT false, buying_limited boolean NOT NULL DEFAULT false, selling_limited boolean NOT NULL DEFAULT false,
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.account_controls TO authenticated; GRANT ALL ON public.account_controls TO service_role;
ALTER TABLE public.account_controls ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.admin_permissions (
 user_id uuid PRIMARY KEY REFERENCES public.profiles(id), principal boolean NOT NULL DEFAULT false,
 areas text[] NOT NULL DEFAULT ARRAY['users','verification','listings','reports','support','audit']::text[]
);
GRANT SELECT ON public.admin_permissions TO authenticated; GRANT ALL ON public.admin_permissions TO service_role;
ALTER TABLE public.admin_permissions ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.can_admin(area text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT EXISTS(SELECT 1 FROM public.user_roles r JOIN public.admin_permissions a ON a.user_id=r.user_id WHERE r.user_id=(SELECT auth.uid()) AND r.role='admin' AND (a.principal OR area=ANY(a.areas))) AND NOT EXISTS(SELECT 1 FROM public.account_controls c WHERE c.user_id=(SELECT auth.uid()) AND (c.status='banned' OR (c.status='suspended' AND (c.suspended_until IS NULL OR c.suspended_until>now()))));
$$;
REVOKE ALL ON FUNCTION public.can_admin(text) FROM public,anon; GRANT EXECUTE ON FUNCTION public.can_admin(text) TO authenticated,service_role;
CREATE POLICY "Own admin permissions" ON public.admin_permissions FOR SELECT TO authenticated USING(user_id=(SELECT auth.uid()) OR (SELECT public.can_admin('permissions')));
CREATE POLICY "Own or administrative account status" ON public.account_controls FOR SELECT TO authenticated USING(user_id=(SELECT auth.uid()) OR (SELECT public.can_admin('users')));
CREATE TABLE public.administrative_measures (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), target_id uuid NOT NULL REFERENCES public.profiles(id),
 action text NOT NULL, reason text NOT NULL, status text NOT NULL DEFAULT 'pending', expires_at timestamptz,
 proposed_by uuid NOT NULL REFERENCES public.profiles(id), approved_by uuid REFERENCES public.profiles(id), created_at timestamptz NOT NULL DEFAULT now(), applied_at timestamptz
);
CREATE INDEX administrative_measures_target_idx ON public.administrative_measures(target_id,created_at DESC);
CREATE INDEX administrative_measures_proposer_idx ON public.administrative_measures(proposed_by);
CREATE INDEX administrative_measures_approver_idx ON public.administrative_measures(approved_by);
GRANT SELECT ON public.administrative_measures TO authenticated; GRANT ALL ON public.administrative_measures TO service_role;
ALTER TABLE public.administrative_measures ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Measures visible to target and authorized administrators" ON public.administrative_measures FOR SELECT TO authenticated USING(target_id=(SELECT auth.uid()) OR (SELECT public.can_admin('users')));
CREATE TABLE public.audit_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor_id uuid REFERENCES public.profiles(id), action text NOT NULL,
 target_id uuid, reason text NOT NULL, details jsonb NOT NULL DEFAULT '{}'::jsonb, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX audit_events_actor_idx ON public.audit_events(actor_id,created_at DESC); CREATE INDEX audit_events_target_idx ON public.audit_events(target_id,created_at DESC);
GRANT SELECT ON public.audit_events TO authenticated; GRANT ALL ON public.audit_events TO service_role;
ALTER TABLE public.audit_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Auditors read immutable history" ON public.audit_events FOR SELECT TO authenticated USING((SELECT public.can_admin('audit')));
CREATE TABLE public.verification_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES public.profiles(id),
 consent boolean NOT NULL DEFAULT false, phone text NOT NULL, full_name text NOT NULL, document_number text NOT NULL,
 birth_date date NOT NULL, expiry_date date NOT NULL, front_path text NOT NULL, back_path text NOT NULL, selfie_path text NOT NULL,
 status text NOT NULL DEFAULT 'manual_review', reason text NOT NULL DEFAULT '', simulation boolean NOT NULL DEFAULT true,
 reviewed_by uuid REFERENCES public.profiles(id), created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX verification_user_idx ON public.verification_submissions(user_id,created_at DESC); CREATE INDEX verification_reviewer_idx ON public.verification_submissions(reviewed_by);
CREATE UNIQUE INDEX verification_open_idx ON public.verification_submissions(user_id) WHERE status IN ('pending','manual_review');
GRANT SELECT,INSERT ON public.verification_submissions TO authenticated; GRANT ALL ON public.verification_submissions TO service_role;
ALTER TABLE public.verification_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Private verification read" ON public.verification_submissions FOR SELECT TO authenticated USING(user_id=(SELECT auth.uid()) OR (SELECT public.can_admin('verification')));
CREATE POLICY "Owner submits unapproved simulation" ON public.verification_submissions FOR INSERT TO authenticated WITH CHECK(user_id=(SELECT auth.uid()) AND consent AND status='manual_review' AND simulation AND reviewed_by IS NULL AND reason='');
CREATE FUNCTION public.validate_verification_submission() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NEW.user_id IS DISTINCT FROM auth.uid() OR NOT NEW.consent OR NEW.status<>'manual_review' OR NOT NEW.simulation OR NEW.reviewed_by IS NOT NULL OR NEW.reason<>'' THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF NEW.phone !~ '^9[0-9]{8}$' OR length(trim(NEW.full_name))<3 OR length(trim(NEW.document_number))<3 OR NEW.birth_date>current_date-interval '18 years' OR NEW.expiry_date<current_date THEN RAISE EXCEPTION 'Invalid verification details'; END IF;
 IF NEW.front_path NOT LIKE auth.uid()::text||'/%' OR NEW.back_path NOT LIKE auth.uid()::text||'/%' OR NEW.selfie_path NOT LIKE auth.uid()::text||'/%' THEN RAISE EXCEPTION 'Invalid file ownership'; END IF;
 IF EXISTS(SELECT 1 FROM public.verification_submissions v WHERE upper(trim(v.document_number))=upper(trim(NEW.document_number)) AND v.user_id<>NEW.user_id AND v.status<>'rejected') THEN RAISE EXCEPTION 'Document requires review'; END IF;
 IF EXISTS(SELECT 1 FROM public.account_controls c WHERE c.user_id=NEW.user_id AND c.status='banned') THEN RAISE EXCEPTION 'Not allowed'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER validate_verification_insert BEFORE INSERT ON public.verification_submissions FOR EACH ROW EXECUTE FUNCTION public.validate_verification_submission();
CREATE TABLE public.support_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES public.profiles(id), subject text NOT NULL,
 description text NOT NULL, status text NOT NULL DEFAULT 'open', response text NOT NULL DEFAULT '', related_measure uuid REFERENCES public.administrative_measures(id),
 answered_by uuid REFERENCES public.profiles(id), created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX support_user_idx ON public.support_requests(user_id,created_at DESC); CREATE INDEX support_measure_idx ON public.support_requests(related_measure); CREATE INDEX support_responder_idx ON public.support_requests(answered_by);
GRANT SELECT,INSERT ON public.support_requests TO authenticated; GRANT ALL ON public.support_requests TO service_role;
ALTER TABLE public.support_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Private support read" ON public.support_requests FOR SELECT TO authenticated USING(user_id=(SELECT auth.uid()) OR (SELECT public.can_admin('support')));
CREATE POLICY "Owners submit support requests" ON public.support_requests FOR INSERT TO authenticated WITH CHECK(user_id=(SELECT auth.uid()) AND length(trim(subject))>=3 AND length(trim(description))>=10 AND status='open' AND response='' AND answered_by IS NULL AND (related_measure IS NULL OR EXISTS(SELECT 1 FROM public.administrative_measures m WHERE m.id=related_measure AND m.target_id=(SELECT auth.uid()))));
CREATE FUNCTION public.marketplace_access(scope text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT auth.uid() IS NOT NULL AND NOT EXISTS(SELECT 1 FROM public.account_controls c WHERE c.user_id=auth.uid() AND (c.status='banned' OR (c.status='suspended' AND (c.suspended_until IS NULL OR c.suspended_until>now())) OR (scope='chat' AND c.chat_limited) OR (scope='buy' AND c.buying_limited) OR (scope='sell' AND c.selling_limited))) AND (scope NOT IN ('buy','sell') OR EXISTS(SELECT 1 FROM public.profiles p WHERE p.id=auth.uid() AND p.identity_verified));
$$;
REVOKE ALL ON FUNCTION public.marketplace_access(text) FROM public,anon; GRANT EXECUTE ON FUNCTION public.marketplace_access(text) TO authenticated,service_role;
CREATE POLICY "Verified active seller insert" ON public.listings AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK((SELECT public.marketplace_access('sell')));
CREATE POLICY "Active account listing changes" ON public.listings AS RESTRICTIVE FOR UPDATE TO authenticated USING((SELECT public.marketplace_access('account'))) WITH CHECK((SELECT public.marketplace_access('account')));
CREATE POLICY "Active account listing removal" ON public.listings AS RESTRICTIVE FOR DELETE TO authenticated USING((SELECT public.marketplace_access('account')));
CREATE POLICY "Verified active buyer orders" ON public.orders AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK((SELECT public.marketplace_access('buy')) AND (SELECT public.has_role((SELECT auth.uid()),'buyer')) AND seller_id<>buyer_id AND status='awaiting_payment' AND release_code_hash IS NULL AND failed_code_attempts=0 AND EXISTS(SELECT 1 FROM public.listings l WHERE l.id=listing_id AND l.seller_id=orders.seller_id AND l.status='active'));
CREATE POLICY "Verified active passport creation" ON public.passports AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK((SELECT public.marketplace_access('sell')));
CREATE POLICY "Active chat starts" ON public.conversations AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK((SELECT public.marketplace_access('chat')));
CREATE POLICY "Active chat changes" ON public.conversations AS RESTRICTIVE FOR UPDATE TO authenticated USING((SELECT public.marketplace_access('chat'))) WITH CHECK((SELECT public.marketplace_access('chat')));
CREATE POLICY "Active chat sends" ON public.messages AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK((SELECT public.marketplace_access('chat')));
CREATE POLICY "Authorized profile directory" ON public.profiles FOR SELECT TO authenticated USING((SELECT public.can_admin('users')) OR (SELECT public.can_admin('verification')));
CREATE POLICY "Authorized listing administration" ON public.listings FOR UPDATE TO authenticated USING((SELECT public.can_admin('listings'))) WITH CHECK((SELECT public.can_admin('listings')));
CREATE POLICY "Verification reviewers see submitted files" ON storage.objects FOR SELECT TO authenticated USING(bucket_id='account-verification-private' AND (SELECT public.can_admin('verification')) AND EXISTS(SELECT 1 FROM public.verification_submissions v WHERE storage.objects.name IN (v.front_path,v.back_path,v.selfie_path)));
CREATE FUNCTION public.admin_review_verification(submission uuid, decision text, review_reason text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v public.verification_submissions;
BEGIN
 IF NOT public.can_admin('verification') OR decision NOT IN ('approved_demo','rejected') OR length(trim(review_reason))<5 THEN RAISE EXCEPTION 'Not allowed'; END IF;
 SELECT * INTO v FROM public.verification_submissions WHERE id=submission FOR UPDATE;
 IF NOT FOUND OR v.user_id=auth.uid() OR v.status NOT IN ('manual_review','pending') THEN RAISE EXCEPTION 'Not allowed'; END IF;
 UPDATE public.verification_submissions SET status=decision,reason=trim(review_reason),reviewed_by=auth.uid(),updated_at=now() WHERE id=submission;
 INSERT INTO public.audit_events(actor_id,action,target_id,reason,details) VALUES(auth.uid(),'verification.'||decision,v.user_id,trim(review_reason),jsonb_build_object('submission',submission,'simulation',true));
 INSERT INTO public.notifications(user_id,type,title,body) VALUES(v.user_id,'verification','Verificação / Verification',decision||': '||trim(review_reason)||' — Simulado / Simulation. Não aprova identidade real.');
END $$;
CREATE FUNCTION public.admin_apply_measure(target uuid, measure_action text, measure_reason text, until_time timestamptz DEFAULT NULL, second_approval uuid DEFAULT NULL) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE m public.administrative_measures; mid uuid; actor uuid:=auth.uid(); paid_count int;
BEGIN
 IF NOT public.can_admin('users') OR target=actor OR length(trim(measure_reason))<5 OR measure_action NOT IN ('warn','limit_chat','limit_buy','limit_sell','suspend','ban','reactivate','reverify') THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.profiles WHERE id=target) OR EXISTS(SELECT 1 FROM public.admin_permissions WHERE user_id=target AND principal) THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF measure_action='suspend' AND (until_time IS NULL OR until_time<=now() OR until_time>now()+interval '366 days') THEN RAISE EXCEPTION 'Invalid suspension'; END IF;
 IF second_approval IS NOT NULL THEN
 SELECT * INTO m FROM public.administrative_measures WHERE id=second_approval FOR UPDATE;
 IF NOT FOUND OR m.target_id<>target OR m.action<>'ban' OR measure_action<>'ban' OR m.status<>'pending' OR m.proposed_by=actor THEN RAISE EXCEPTION 'Independent approval required'; END IF;
 mid:=m.id;
 UPDATE public.administrative_measures SET status='applied',approved_by=actor,applied_at=now() WHERE id=mid;
 ELSE
 INSERT INTO public.administrative_measures(target_id,action,reason,expires_at,proposed_by,status,applied_at) VALUES(target,measure_action,trim(measure_reason),until_time,actor,CASE WHEN measure_action='ban' THEN 'pending' ELSE 'applied' END,CASE WHEN measure_action='ban' THEN NULL ELSE now() END) RETURNING id INTO mid;
 END IF;
 IF measure_action<>'ban' OR second_approval IS NOT NULL THEN
 INSERT INTO public.account_controls(user_id) VALUES(target) ON CONFLICT DO NOTHING;
 UPDATE public.account_controls SET status=CASE WHEN measure_action='ban' THEN 'banned' WHEN measure_action='suspend' THEN 'suspended' WHEN measure_action='reactivate' THEN 'active' ELSE status END,
 reason=trim(measure_reason),suspended_until=CASE WHEN measure_action='suspend' THEN until_time WHEN measure_action IN ('ban','reactivate') THEN NULL ELSE suspended_until END,
 chat_limited=CASE WHEN measure_action='limit_chat' THEN true WHEN measure_action='reactivate' THEN false ELSE chat_limited END,
 buying_limited=CASE WHEN measure_action='limit_buy' THEN true WHEN measure_action='reactivate' THEN false ELSE buying_limited END,
 selling_limited=CASE WHEN measure_action='limit_sell' THEN true WHEN measure_action='reactivate' THEN false ELSE selling_limited END,updated_at=now() WHERE user_id=target;
 IF measure_action='reverify' THEN UPDATE public.profiles SET identity_verified=false WHERE id=target; END IF;
 IF measure_action IN ('suspend','ban','limit_sell') THEN UPDATE public.listings SET status='paused' WHERE seller_id=target AND status IN ('active','pending') AND NOT EXISTS(SELECT 1 FROM public.orders o WHERE o.listing_id=listings.id AND o.status NOT IN ('awaiting_payment','cancelled','released')); END IF;
 END IF;
 SELECT count(*) INTO paid_count FROM public.orders WHERE (buyer_id=target OR seller_id=target) AND status NOT IN ('awaiting_payment','cancelled','released');
 INSERT INTO public.audit_events(actor_id,action,target_id,reason,details) VALUES(actor,'measure.'||measure_action,target,trim(measure_reason),jsonb_build_object('measure',mid,'second_approval',second_approval,'preserved_paid_orders',paid_count));
 INSERT INTO public.notifications(user_id,type,title,body) VALUES(target,'account_measure','Medida administrativa / Account measure',measure_action||': '||trim(measure_reason)||CASE WHEN until_time IS NOT NULL THEN ' — '||until_time::text ELSE '' END||CASE WHEN measure_action='ban' AND second_approval IS NULL THEN ' — A aguardar segundo administrador / Awaiting second administrator' ELSE '' END);
 RETURN mid;
END $$;
CREATE FUNCTION public.admin_answer_support(request_id uuid, answer text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.support_requests;
BEGIN
 IF NOT public.can_admin('support') OR length(trim(answer))<5 THEN RAISE EXCEPTION 'Not allowed'; END IF;
 SELECT * INTO r FROM public.support_requests WHERE id=request_id FOR UPDATE;
 IF NOT FOUND OR r.user_id=auth.uid() THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF r.related_measure IS NOT NULL AND EXISTS(SELECT 1 FROM public.administrative_measures m WHERE m.id=r.related_measure AND auth.uid() IN (m.proposed_by,m.approved_by)) THEN RAISE EXCEPTION 'Independent reviewer required'; END IF;
 UPDATE public.support_requests SET response=trim(answer),status='answered',answered_by=auth.uid(),updated_at=now() WHERE id=request_id;
 INSERT INTO public.audit_events(actor_id,action,target_id,reason) VALUES(auth.uid(),'support.answered',r.user_id,trim(answer));
 INSERT INTO public.notifications(user_id,type,title,body) VALUES(r.user_id,'support','Resposta do apoio / Support reply',trim(answer));
END $$;
CREATE FUNCTION public.admin_moderate_listing(listing uuid, new_status text, moderation_reason text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE owner uuid;
BEGIN
 IF NOT public.can_admin('listings') OR new_status NOT IN ('active','paused','removed','pending') OR length(trim(moderation_reason))<5 THEN RAISE EXCEPTION 'Not allowed'; END IF;
 SELECT seller_id INTO owner FROM public.listings WHERE id=listing FOR UPDATE;
 IF NOT FOUND OR owner=auth.uid() OR EXISTS(SELECT 1 FROM public.orders o WHERE o.listing_id=listing AND o.status NOT IN ('awaiting_payment','cancelled','released')) THEN RAISE EXCEPTION 'Review ongoing purchase first'; END IF;
 UPDATE public.listings SET status=new_status WHERE id=listing;
 INSERT INTO public.audit_events(actor_id,action,target_id,reason,details) VALUES(auth.uid(),'listing.'||new_status,owner,trim(moderation_reason),jsonb_build_object('listing',listing));
 INSERT INTO public.notifications(user_id,type,title,body) VALUES(owner,'listing','Anúncio atualizado / Listing updated',new_status||': '||trim(moderation_reason));
END $$;
REVOKE ALL ON FUNCTION public.admin_review_verification(uuid,text,text),public.admin_apply_measure(uuid,text,text,timestamptz,uuid),public.admin_answer_support(uuid,text),public.admin_moderate_listing(uuid,text,text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.admin_review_verification(uuid,text,text),public.admin_apply_measure(uuid,text,text,timestamptz,uuid),public.admin_answer_support(uuid,text),public.admin_moderate_listing(uuid,text,text) TO authenticated,service_role;