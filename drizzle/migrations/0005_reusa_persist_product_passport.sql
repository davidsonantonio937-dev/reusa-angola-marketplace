ALTER TABLE public.passports ADD COLUMN IF NOT EXISTS serial_number text, ADD COLUMN IF NOT EXISTS photo_path text, ADD COLUMN IF NOT EXISTS video_path text, ADD COLUMN IF NOT EXISTS verification_status text NOT NULL DEFAULT 'pending';
CREATE UNIQUE INDEX IF NOT EXISTS passports_serial_unique_idx ON public.passports(serial_number) WHERE serial_number IS NOT NULL;
CREATE INDEX IF NOT EXISTS passports_listing_idx ON public.passports(listing_id);
CREATE INDEX IF NOT EXISTS passports_submitter_created_idx ON public.passports(submitted_by,created_at DESC);
CREATE OR REPLACE FUNCTION public.submit_product_passport(product_listing uuid,code text,serial text,photo text,video text,photo_storage_path text,video_storage_path text) RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(),'seller') THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF NOT EXISTS (SELECT 1 FROM public.listings WHERE id=product_listing AND seller_id=auth.uid() AND status NOT IN ('removed','sold')) THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF length(trim(serial))<3 OR length(trim(code))<8 OR photo='' OR video='' OR split_part(photo_storage_path,'/',1)<>auth.uid()::text OR split_part(video_storage_path,'/',1)<>auth.uid()::text THEN RAISE EXCEPTION 'Invalid passport'; END IF;
 INSERT INTO public.passports(listing_id,passport_code,submitted_by,photo_url,video_url,serial_number,photo_path,video_path,verification_status) VALUES(product_listing,code,auth.uid(),photo,video,trim(serial),photo_storage_path,video_storage_path,'pending');
 UPDATE public.listings SET passport_code=code WHERE id=product_listing AND seller_id=auth.uid();
END; $$;
REVOKE ALL ON FUNCTION public.submit_product_passport(uuid,text,text,text,text,text,text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.submit_product_passport(uuid,text,text,text,text,text,text) TO authenticated;