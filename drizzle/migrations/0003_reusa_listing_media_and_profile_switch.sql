ALTER TABLE public.listings ADD COLUMN IF NOT EXISTS image_paths text[] NOT NULL DEFAULT '{}', ADD COLUMN IF NOT EXISTS video_path text, ADD COLUMN IF NOT EXISTS neighborhood text NOT NULL DEFAULT '', ADD COLUMN IF NOT EXISTS serial_number text, ADD COLUMN IF NOT EXISTS seller_display_name text NOT NULL DEFAULT 'Vendedor REUSA AO';
CREATE INDEX IF NOT EXISTS listings_seller_created_idx ON public.listings(seller_id,created_at DESC);
CREATE OR REPLACE FUNCTION public.activate_marketplace_profile(requested_role text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 IF auth.uid() IS NULL OR requested_role NOT IN ('buyer','seller') THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id=auth.uid() AND role IN ('buyer','seller')) THEN RAISE EXCEPTION 'Not allowed'; END IF;
 INSERT INTO public.user_roles(user_id,role) VALUES(auth.uid(),requested_role) ON CONFLICT(user_id,role) DO NOTHING;
END; $$;
REVOKE ALL ON FUNCTION public.activate_marketplace_profile(text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.activate_marketplace_profile(text) TO authenticated;