DROP POLICY IF EXISTS "Anyone can read tool search cache" ON public.tool_search_cache;
REVOKE SELECT ON public.tool_search_cache FROM anon, authenticated;