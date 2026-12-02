GRANT SELECT ON public.listings TO anon;
CREATE POLICY "Visitors read active listings" ON public.listings FOR SELECT TO anon USING (status = 'active');