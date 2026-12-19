DROP POLICY IF EXISTS "Anyone can read review reactions" ON public.review_reactions;
DROP POLICY IF EXISTS "Anyone can read travel intel cache" ON public.travel_intel_cache;

REVOKE SELECT ON public.review_reactions FROM anon, authenticated;
REVOKE SELECT ON public.travel_intel_cache FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_review_reaction_summary(_slug text, _session_id text)
RETURNS TABLE(helpful_count bigint, own_reaction text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    (SELECT count(*) FROM public.review_reactions r
      WHERE r.slug = _slug AND r.reaction = 'helpful') AS helpful_count,
    (SELECT r.reaction FROM public.review_reactions r
      WHERE r.slug = _slug AND r.session_id = _session_id
        AND _session_id IS NOT NULL AND length(_session_id) >= 8
      LIMIT 1) AS own_reaction;
$$;

REVOKE EXECUTE ON FUNCTION public.get_review_reaction_summary(text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.get_review_reaction_summary(text, text) TO anon, authenticated, service_role;