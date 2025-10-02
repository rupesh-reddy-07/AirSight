import { DashboardClient } from "@/components/dashboard/dashboard-client"
import { createClient } from "@/lib/supabase/server"
import { LiveDataFetcher } from "@/components/dashboard/live-data-fetcher"
import { RealTimeAQICard } from "@/components/dashboard/real-time-aqi-card"

export const dynamic = "force-dynamic"
export const revalidate = 0

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: aqiData } = await supabase
    .from("aqi_data")
    .select("*")
    .eq("data_type", "current") // Updated to align with schema ('current' | 'forecast')
    .order("created_at", { ascending: false })
    .limit(10)

  const { data: policies } = await supabase
    .from("policy_recommendations")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(4)

  const { count: pendingReports } = await supabase
    .from("pollution_reports") // Updated to fix table name per schema (pollution_reports)
    .select("*", { count: "only", head: true })
    .eq("status", "pending")

  // Mock user and profile data for demo
  const user = {
    id: "demo-user",
    email: "admin@delhi.gov.in",
  }

  const profile = {
    id: "demo-user",
    full_name: "Dr. Rajesh Kumar",
    role: "government",
    organization: "Delhi Pollution Control Committee",
  }

  return (
    <div>
      <div className="container mx-auto px-4 pt-20 pb-4">
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <RealTimeAQICard />
          <LiveDataFetcher />
        </div>
      </div>

      <DashboardClient
        user={user}
        profile={profile}
        aqiData={aqiData || []}
        policies={policies || []}
        pendingReports={pendingReports || 0}
      />
    </div>
  )
}
