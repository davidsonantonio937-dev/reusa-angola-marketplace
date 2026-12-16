DROP POLICY "Seller inserts own listing" ON public.listings;
CREATE POLICY "Seller inserts own listing" ON public.listings FOR INSERT TO authenticated WITH CHECK ((select auth.uid())=seller_id AND (select public.has_role((select auth.uid()),'seller')));
DROP POLICY "Seller updates own listing" ON public.listings;
CREATE POLICY "Seller updates own listing" ON public.listings FOR UPDATE TO authenticated USING ((select auth.uid())=seller_id AND (select public.has_role((select auth.uid()),'seller'))) WITH CHECK ((select auth.uid())=seller_id AND (select public.has_role((select auth.uid()),'seller')));
