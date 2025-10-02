"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LivePollutionDashboard } from "@/components/live-pollution-dashboard"
import {
  MapPin,
  TrendingUp,
  AlertTriangle,
  Download,
  RefreshCw,
  BarChart3,
  Globe,
  Shield,
  LogOut,
  Brain,
} from "lucide-react"
import { PollutionMap } from "@/components/dashboard/pollution-map"
import { ForecastChart } from "@/components/dashboard/forecast-chart"
import { SourceBreakdown } from "@/components/dashboard/source-breakdown"
import { PolicyRecommendations } from "@/components/dashboard/policy-recommendations"
import { useRouter } from "next/navigation"

interface DashboardClientProps {
  user: any
  profile: any
  aqiData: any[]
  policies: any[]
  pendingReports: number
}

export function DashboardClient({ user, profile, aqiData, policies, pendingReports }: DashboardClientProps) {
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [timeRange, setTimeRange] = useState("7d")
  const router = useRouter()

  const currentAQI =
    aqiData.length > 0 ? Math.round(aqiData.reduce((sum, item) => sum + item.aqi_value, 0) / aqiData.length) : 287
  const aqiStatus = currentAQI > 300 ? "Hazardous" : currentAQI > 200 ? "Very Unhealthy" : "Unhealthy"
  const aqiColor = currentAQI > 300 ? "text-red-500" : currentAQI > 200 ? "text-orange-500" : "text-yellow-500"

  const handleLogout = async () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
                Government Dashboard
              </Badge>
              <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Welcome, {profile?.full_name || user.email}</span>
                <Badge variant="secondary">{profile?.role}</Badge>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-40 glass-effect bg-transparent">
                  <SelectValue placeholder="Select Region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Delhi-NCR</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="gurgaon">Gurgaon</SelectItem>
                  <SelectItem value="noida">Noida</SelectItem>
                  <SelectItem value="faridabad">Faridabad</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button size="sm" className="gradient-bg">
                <Download className="w-4 h-4 mr-2" />
                Export Report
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
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current AQI</p>
                  <p className={`text-3xl font-bold ${aqiColor}`}>{currentAQI}</p>
                  <p className={`text-sm ${aqiColor}`}>{aqiStatus}</p>
                </div>
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Hotspots</p>
                  <p className="text-3xl font-bold text-orange-500">{aqiData.length}</p>
                  <p className="text-sm text-green-500">Monitoring locations</p>
                </div>
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-orange-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Reports</p>
                  <p className="text-3xl font-bold text-blue-500">{pendingReports}</p>
                  <p className="text-sm text-muted-foreground">Citizen reports</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Policy Actions</p>
                  <p className="text-3xl font-bold text-green-500">{policies.length}</p>
                  <p className="text-sm text-muted-foreground">Recommended</p>
                </div>
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Content */}
        <Tabs defaultValue="sources" className="space-y-6">
          <TabsList className="glass-effect bg-transparent border border-border/50">
            <TabsTrigger value="sources">AI Source Analysis</TabsTrigger>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="forecast">Forecasting</TabsTrigger>
            <TabsTrigger value="policies">Policy Engine</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="live">Real-Time Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="sources" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* AI Source Identification */}
              <Card className="glass-effect border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="w-5 h-5 text-primary" />
                    <span>AI Pollution Source Detection</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-sm">Vehicular Emissions</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">42%</div>
                        <div className="text-xs text-muted-foreground">Primary source</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span className="text-sm">Industrial Emissions</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">28%</div>
                        <div className="text-xs text-muted-foreground">Secondary source</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm">Construction Dust</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">18%</div>
                        <div className="text-xs text-muted-foreground">Tertiary source</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Agricultural Burning</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">12%</div>
                        <div className="text-xs text-muted-foreground">Seasonal factor</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Real-time Source Tracking */}
              <Card className="glass-effect border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>Real-time Source Tracking</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 glass-effect rounded-lg border-l-4 border-red-500">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-semibold text-sm">Heavy Traffic Detected</div>
                          <div className="text-xs text-muted-foreground">Ring Road, Lajpat Nagar</div>
                        </div>
                        <Badge variant="destructive" className="text-xs">
                          Critical
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mt-2">AI Confidence: 94%</div>
                    </div>
                    <div className="p-3 glass-effect rounded-lg border-l-4 border-orange-500">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-semibold text-sm">Industrial Spike</div>
                          <div className="text-xs text-muted-foreground">Mayapuri Industrial Area</div>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          High
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mt-2">AI Confidence: 87%</div>
                    </div>
                    <div className="p-3 glass-effect rounded-lg border-l-4 border-yellow-500">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-semibold text-sm">Construction Activity</div>
                          <div className="text-xs text-muted-foreground">Dwarka Expressway</div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          Medium
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mt-2">AI Confidence: 78%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Source Breakdown */}
            <Card className="glass-effect border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <span>AI-Powered Source Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SourceBreakdown />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Interactive Map */}
              <Card className="glass-effect border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>Delhi-NCR Pollution Hotspots</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <PollutionMap aqiData={aqiData} />
                </CardContent>
              </Card>

              {/* Real-time Forecast */}
              <Card className="glass-effect border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <span>7-Day AQI Forecast</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ForecastChart aqiData={aqiData} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="forecast" className="space-y-6">
            <Card className="glass-effect border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span>Advanced AQI Forecasting</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ForecastChart aqiData={aqiData} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="policies" className="space-y-6">
            <PolicyRecommendations policies={policies} />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <LivePollutionDashboard />
          </TabsContent>

          <TabsContent value="live" className="space-y-6">
            <Card className="glass-effect border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span>Live Pollution Dashboard</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LivePollutionDashboard />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
