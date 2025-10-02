-- Update RLS to allow unauthenticated (public) SELECT on aqi_data and policy_recommendations.
-- This complements server-side APIs that should be publicly readable.

-- aqi_data: drop old policy if exists and recreate for public
DROP POLICY IF EXISTS "aqi_data_select_all" ON public.aqi_data;
CREATE POLICY "aqi_data_select_all_public"
ON public.aqi_data
FOR SELECT
TO public
USING (true);

-- policy_recommendations: drop old policy and recreate for public
DROP POLICY IF EXISTS "policy_select_all" ON public.policy_recommendations;
CREATE POLICY "policy_select_all_public"
ON public.policy_recommendations
FOR SELECT
TO public
USING (true);
