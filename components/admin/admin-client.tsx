"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Globe,
  FileText,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Download,
  Settings,
  BarChart3,
  LogOut,
} from "lucide-react"
import { ReportsManagement } from "@/components/admin/reports-management"
import { ForecastReview } from "@/components/admin/forecast-review"
import { PolicyTracking } from "@/components/admin/policy-tracking"
import { UserManagement } from "@/components/admin/user-management"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface AdminClientProps {
  user: any
  profile: any
  reports: any[]
  policies: any[]
  profiles: any[]
  stats: {
    pendingReports: number
    resolvedReports: number
    activeUsers: number
    criticalAlerts: number
  }
}

export function AdminClient({ user, profile, reports, policies, profiles, stats }: AdminClientProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="border-b border-border/50 glass-effect">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold gradient-text">AirSight</span>
              </div>
              <Badge variant="outline" className="glass-effect border-primary/20">
                Admin Panel
              </Badge>
              <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Welcome, {profile?.full_name || user.email}</span>
                <Badge variant="secondary">{profile?.role}</Badge>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button size="sm" className="gradient-bg">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout} className="glass-effect bg-transparent">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Admin Dashboard Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Reports</p>
                  <p className="text-3xl font-bold text-orange-500">{stats.pendingReports}</p>
                  <p className="text-sm text-muted-foreground">Awaiting review</p>
                </div>
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Resolved Reports</p>
                  <p className="text-3xl font-bold text-green-500">{stats.resolvedReports}</p>
                  <p className="text-sm text-green-500">Successfully handled</p>
                </div>
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                  <p className="text-3xl font-bold text-blue-500">{stats.activeUsers}</p>
                  <p className="text-sm text-blue-500">Registered users</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Critical Alerts</p>
                  <p className="text-3xl font-bold text-red-500">{stats.criticalAlerts}</p>
                  <p className="text-sm text-red-500">Requires attention</p>
                </div>
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter Bar */}
        <Card className="glass-effect border-primary/20 mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reports, users, or policies..."
                  className="pl-10 glass-effect bg-transparent"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40 glass-effect bg-transparent">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="reviewing">In Review</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="glass-effect bg-transparent">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Admin Tabs */}
        <Tabs defaultValue="reports" className="space-y-6">
          <TabsList className="glass-effect bg-transparent border border-border/50">
            <TabsTrigger value="reports" className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Reports</span>
            </TabsTrigger>
            <TabsTrigger value="forecasts" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Forecasts</span>
            </TabsTrigger>
            <TabsTrigger value="policies" className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4" />
              <span>Policies</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Users</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reports">
            <ReportsManagement reports={reports} searchQuery={searchQuery} statusFilter={statusFilter} />
          </TabsContent>

          <TabsContent value="forecasts">
            <ForecastReview />
          </TabsContent>

          <TabsContent value="policies">
            <PolicyTracking policies={policies} />
          </TabsContent>

          <TabsContent value="users">
            <UserManagement profiles={profiles} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
