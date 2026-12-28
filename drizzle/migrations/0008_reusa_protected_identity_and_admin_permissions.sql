CREATE FUNCTION public.protect_identity_approval() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF NEW.identity_verified AND (TG_OP='INSERT' OR NEW.identity_verified IS DISTINCT FROM OLD.identity_verified) AND coalesce(auth.role(),'')<>'service_role' THEN RAISE EXCEPTION 'Identity approval requires authorized verification'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER protect_identity BEFORE INSERT OR UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.protect_identity_approval();
CREATE FUNCTION public.admin_grant_access(target uuid, allowed_areas text[], make_principal boolean DEFAULT false) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.admin_permissions a JOIN public.user_roles r ON r.user_id=a.user_id AND r.role='admin' WHERE a.user_id=auth.uid() AND a.principal) OR NOT public.can_admin('permissions') OR target=auth.uid() OR NOT EXISTS(SELECT 1 FROM public.profiles WHERE id=target) OR NOT allowed_areas<@ARRAY['users','verification','listings','reports','support','audit','points','finance','settings','disputes','permissions']::text[] THEN RAISE EXCEPTION 'Not allowed'; END IF;
 INSERT INTO public.user_roles(user_id,role) VALUES(target,'admin') ON CONFLICT(user_id,role) DO NOTHING;
 INSERT INTO public.admin_permissions(user_id,principal,areas) VALUES(target,make_principal,allowed_areas) ON CONFLICT(user_id) DO UPDATE SET principal=EXCLUDED.principal,areas=EXCLUDED.areas;
 INSERT INTO public.audit_events(actor_id,action,target_id,reason,details) VALUES(auth.uid(),'admin.authorized',target,'Authorized by principal administrator',jsonb_build_object('areas',allowed_areas,'principal',make_principal));
END $$;
REVOKE ALL ON FUNCTION public.admin_grant_access(uuid,text[],boolean) FROM public,anon; GRANT EXECUTE ON FUNCTION public.admin_grant_access(uuid,text[],boolean) TO authenticated,service_role;
CREATE TABLE public.marketplace_settings (
 key text PRIMARY KEY, value numeric NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(), updated_by uuid REFERENCES public.profiles(id)
);
CREATE INDEX marketplace_settings_actor_idx ON public.marketplace_settings(updated_by);
GRANT SELECT ON public.marketplace_settings TO anon,authenticated; GRANT ALL ON public.marketplace_settings TO service_role;
ALTER TABLE public.marketplace_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public numeric settings" ON public.marketplace_settings FOR SELECT TO anon,authenticated USING(true);
INSERT INTO public.marketplace_settings(key,value) VALUES('commission_percent',5),('buyer_protection_fee',1000),('minimum_listing_price',20000),('deposit_hours',48),('collection_hours',48),('reservation_minutes',30),('non_collection_percent',3),('non_collection_min',1000),('non_collection_max',10000),('point_service_fee',1500),('file_limit_mb',10),('voice_limit_seconds',120),('file_attempts',3),('sold_archive_days',3),('approved_location_enabled',0);
CREATE FUNCTION public.admin_save_setting(setting_key text, setting_value numeric, change_reason text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT public.can_admin('settings') OR length(trim(change_reason))<5 OR setting_value<0 OR setting_value>10000000 OR NOT EXISTS(SELECT 1 FROM public.marketplace_settings WHERE key=setting_key) OR (setting_key IN ('commission_percent','non_collection_percent') AND setting_value>49) OR (setting_key='approved_location_enabled' AND setting_value NOT IN(0,1)) THEN RAISE EXCEPTION 'Invalid setting'; END IF;
 UPDATE public.marketplace_settings SET value=setting_value,updated_by=auth.uid(),updated_at=now() WHERE key=setting_key;
 INSERT INTO public.audit_events(actor_id,action,reason,details) VALUES(auth.uid(),'setting.updated',trim(change_reason),jsonb_build_object('key',setting_key,'value',setting_value));
END $$;
REVOKE ALL ON FUNCTION public.admin_save_setting(text,numeric,text) FROM public,anon; GRANT EXECUTE ON FUNCTION public.admin_save_setting(text,numeric,text) TO authenticated,service_role;
CREATE FUNCTION public.validate_listing_publication() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF TG_OP='INSERT' AND (SELECT auth.uid())=NEW.seller_id THEN NEW.status:='pending'; END IF;
 IF TG_OP='INSERT' AND NEW.price_kz<(SELECT value FROM public.marketplace_settings WHERE key='minimum_listing_price') THEN RAISE EXCEPTION 'Price below configured minimum'; END IF;
 IF NEW.status='active' AND NEW.category IN ('Telemóveis','Computadores','PlayStation','Mota','Motas','TV e Áudio','Televisores') AND coalesce(NEW.passport_code,'')='' AND (TG_OP='INSERT' OR OLD.status<>'active') THEN RAISE EXCEPTION 'Passport required before approval'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER validate_listing_publication BEFORE INSERT OR UPDATE ON public.listings FOR EACH ROW EXECUTE FUNCTION public.validate_listing_publication();