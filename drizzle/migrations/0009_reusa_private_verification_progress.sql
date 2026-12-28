CREATE TABLE public.verification_drafts (user_id uuid PRIMARY KEY REFERENCES public.profiles(id), payload jsonb NOT NULL DEFAULT '{}'::jsonb, updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT,INSERT,UPDATE,DELETE ON public.verification_drafts TO authenticated; GRANT ALL ON public.verification_drafts TO service_role;
ALTER TABLE public.verification_drafts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own verification draft select" ON public.verification_drafts FOR SELECT TO authenticated USING(user_id=(SELECT auth.uid()));
CREATE POLICY "Own verification draft insert" ON public.verification_drafts FOR INSERT TO authenticated WITH CHECK(user_id=(SELECT auth.uid()));
CREATE POLICY "Own verification draft update" ON public.verification_drafts FOR UPDATE TO authenticated USING(user_id=(SELECT auth.uid())) WITH CHECK(user_id=(SELECT auth.uid()));
CREATE POLICY "Own verification draft delete" ON public.verification_drafts FOR DELETE TO authenticated USING(user_id=(SELECT auth.uid()));