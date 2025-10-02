import { createClient } from "@/lib/supabase/server"
import { CitizenClient } from "@/components/citizen/citizen-client"

export default async function CitizenPortalPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  let profile = null
  if (user) {
    const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single()
    profile = data
  }

  const { data: aqiData } = await supabase
    .from("aqi_data")
    .select("*")
    .eq("data_type", "current")
    .order("created_at", { ascending: false })
    .limit(5)

  return <CitizenClient user={user} profile={profile} aqiData={aqiData || []} />
}
