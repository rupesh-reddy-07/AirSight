import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminClient } from "@/components/admin/admin-client"

export default async function AdminPanelPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (!profile || profile.role !== "admin") {
    redirect("/dashboard")
  }

  const { data: reports } = await supabase
    .from("pollution_reports")
    .select(`
      *,
      profiles!pollution_reports_user_id_fkey(full_name, email)
    `)
    .order("created_at", { ascending: false })

  const { data: policies } = await supabase
    .from("policy_recommendations")
    .select("*")
    .order("created_at", { ascending: false })

  const { data: profiles } = await supabase.from("profiles").select("*").order("created_at", { ascending: false })

  const pendingReports = reports?.filter((r) => r.status === "pending").length || 0
  const resolvedReports = reports?.filter((r) => r.status === "resolved").length || 0
  const criticalReports = reports?.filter((r) => r.severity === "critical").length || 0

  return (
    <AdminClient
      user={user}
      profile={profile}
      reports={reports || []}
      policies={policies || []}
      profiles={profiles || []}
      stats={{
        pendingReports,
        resolvedReports,
        activeUsers: profiles?.length || 0,
        criticalAlerts: criticalReports,
      }}
    />
  )
}
