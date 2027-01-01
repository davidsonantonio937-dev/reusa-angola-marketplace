CREATE FUNCTION public.admin_workspace(area text, page_number integer DEFAULT 0, search_text text DEFAULT '') RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE result jsonb; off integer:=greatest(0,page_number)*25; q text:='%'||left(search_text,100)||'%';
BEGIN
 IF area='dashboard' THEN
 IF NOT EXISTS(SELECT 1 FROM public.admin_permissions a JOIN public.user_roles r ON r.user_id=a.user_id WHERE a.user_id=auth.uid() AND r.role='admin') THEN RAISE EXCEPTION 'Not allowed'; END IF;
 RETURN jsonb_build_object('users',CASE WHEN public.can_admin('users') THEN (SELECT count(*) FROM public.profiles) ELSE NULL END,'active_listings',(SELECT count(*) FROM public.listings WHERE status='active'),'pending_listings',(SELECT count(*) FROM public.listings WHERE status='pending'),'verifications',CASE WHEN public.can_admin('verification') THEN (SELECT count(*) FROM public.verification_submissions WHERE status='manual_review') ELSE NULL END,'reports',CASE WHEN public.can_admin('reports') THEN (SELECT count(*) FROM public.reports WHERE status='pending') ELSE NULL END,'support',CASE WHEN public.can_admin('support') THEN (SELECT count(*) FROM public.support_requests WHERE status='open') ELSE NULL END);
 END IF;
 IF NOT public.can_admin(area) THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF area='users' THEN
 SELECT jsonb_build_object('count',(SELECT count(*) FROM public.profiles WHERE full_name ILIKE q OR phone ILIKE q),'rows',coalesce(jsonb_agg(to_jsonb(t)),'[]'::jsonb)) INTO result FROM (SELECT p.id,p.full_name,p.phone,p.province,p.identity_verified,p.created_at,coalesce(c.status,'active') status,coalesce(c.reason,'') reason,c.suspended_until,(SELECT array_agg(role) FROM public.user_roles r WHERE r.user_id=p.id) roles FROM public.profiles p LEFT JOIN public.account_controls c ON c.user_id=p.id WHERE p.full_name ILIKE q OR p.phone ILIKE q ORDER BY p.created_at DESC,p.id LIMIT 25 OFFSET off)t;
 ELSIF area='verification' THEN
 SELECT jsonb_build_object('count',(SELECT count(*) FROM public.verification_submissions WHERE full_name ILIKE q),'rows',coalesce(jsonb_agg(to_jsonb(t)),'[]'::jsonb)) INTO result FROM (SELECT * FROM public.verification_submissions WHERE full_name ILIKE q ORDER BY created_at DESC,id LIMIT 25 OFFSET off)t;
 ELSIF area='listings' THEN
 SELECT jsonb_build_object('count',(SELECT count(*) FROM public.listings WHERE title ILIKE q),'rows',coalesce(jsonb_agg(to_jsonb(t)),'[]'::jsonb)) INTO result FROM (SELECT id,title,seller_id,seller_display_name,price_kz,status,category,passport_code,created_at FROM public.listings WHERE title ILIKE q ORDER BY created_at DESC,id LIMIT 25 OFFSET off)t;
 ELSIF area='audit' THEN
 SELECT jsonb_build_object('count',(SELECT count(*) FROM public.audit_events WHERE action ILIKE q OR reason ILIKE q),'rows',coalesce(jsonb_agg(to_jsonb(t)),'[]'::jsonb)) INTO result FROM (SELECT a.*,p.full_name actor_name FROM public.audit_events a LEFT JOIN public.profiles p ON p.id=a.actor_id WHERE action ILIKE q OR a.reason ILIKE q ORDER BY a.created_at DESC,a.id LIMIT 25 OFFSET off)t;
 ELSIF area='support' THEN
 SELECT jsonb_build_object('count',(SELECT count(*) FROM public.support_requests WHERE subject ILIKE q),'rows',coalesce(jsonb_agg(to_jsonb(t)),'[]'::jsonb)) INTO result FROM (SELECT * FROM public.support_requests WHERE subject ILIKE q ORDER BY created_at DESC,id LIMIT 25 OFFSET off)t;
 ELSIF area='reports' THEN
 SELECT jsonb_build_object('count',(SELECT count(*) FROM public.reports WHERE reason ILIKE q),'rows',coalesce(jsonb_agg(to_jsonb(t)),'[]'::jsonb)) INTO result FROM (SELECT id,reason,description,status,reporter_id,listing_id,created_at FROM public.reports WHERE reason ILIKE q ORDER BY created_at DESC,id LIMIT 25 OFFSET off)t;
 ELSIF area='finance' OR area='disputes' THEN
 SELECT jsonb_build_object('count',(SELECT count(*) FROM public.orders WHERE (area<>'disputes' OR status='disputed') AND id::text ILIKE q),'rows',coalesce(jsonb_agg(to_jsonb(t)),'[]'::jsonb)) INTO result FROM (SELECT id,listing_id,buyer_id,seller_id,product_price_kz,platform_fee_kz,status,created_at,dispute_reason FROM public.orders WHERE (area<>'disputes' OR status='disputed') AND id::text ILIKE q ORDER BY created_at DESC,id LIMIT 25 OFFSET off)t;
 ELSE RETURN jsonb_build_object('count',0,'rows','[]'::jsonb); END IF;
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.admin_workspace(text,integer,text) FROM public,anon; GRANT EXECUTE ON FUNCTION public.admin_workspace(text,integer,text) TO authenticated,service_role;
CREATE FUNCTION public.admin_user_file(target uuid) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT public.can_admin('users') THEN RAISE EXCEPTION 'Not allowed'; END IF;
 RETURN jsonb_build_object('measures',coalesce((SELECT jsonb_agg(to_jsonb(t)) FROM (SELECT * FROM public.administrative_measures WHERE target_id=target ORDER BY created_at DESC LIMIT 50)t),'[]'::jsonb),
 'audit',CASE WHEN public.can_admin('audit') THEN coalesce((SELECT jsonb_agg(to_jsonb(t)) FROM (SELECT * FROM public.audit_events WHERE target_id=target ORDER BY created_at DESC LIMIT 50)t),'[]'::jsonb) ELSE '[]'::jsonb END,
 'listings',coalesce((SELECT jsonb_agg(to_jsonb(t)) FROM (SELECT id,title,status,price_kz FROM public.listings WHERE seller_id=target ORDER BY created_at DESC LIMIT 25)t),'[]'::jsonb),
 'orders',CASE WHEN public.can_admin('finance') THEN coalesce((SELECT jsonb_agg(to_jsonb(t)) FROM (SELECT id,status,product_price_kz,created_at FROM public.orders WHERE buyer_id=target OR seller_id=target ORDER BY created_at DESC LIMIT 25)t),'[]'::jsonb) ELSE '[]'::jsonb END);
END $$;
REVOKE ALL ON FUNCTION public.admin_user_file(uuid) FROM public,anon; GRANT EXECUTE ON FUNCTION public.admin_user_file(uuid) TO authenticated,service_role;