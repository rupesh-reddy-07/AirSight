import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowLeft, Radio, Activity, MapPin, TrendingUp } from "lucide-react"
import { RealTimeAQICard } from "@/components/dashboard/real-time-aqi-card"
import { PollutionMap } from "@/components/dashboard/pollution-map"
import { LivePollutionDashboard } from "@/components/live-pollution-dashboard"

export const dynamic = "force-dynamic"
export const revalidate = 0

export default function RealTimeAnalyticsPage() {
  // Server-side check of configured data sources (kept on server for security)
  const hasWAQI = !!process.env.WAQI_API_TOKEN
  const hasOWM = !!process.env.OPENWEATHERMAP_API_KEY
  const hasIQAir = !!process.env.IQAIR_API_KEY

  const sources = [
    { key: "WAQI", enabled: hasWAQI },
    { key: "OpenWeatherMap", enabled: hasOWM },
    { key: "IQAir", enabled: hasIQAir },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Top actions */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="glass-effect bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-balance">
            <span className="gradient-text">Real-time Analytics</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty">
            Live air quality analytics for Delhi-NCR with automatic updates via Server-Sent Events.
          </p>
        </header>

        {/* Key overview */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <RealTimeAQICard />
          <Card className="glass-effect border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Radio className="w-5 h-5 text-primary" />
                <span>Live Stream Status</span>
              </CardTitle>
              <CardDescription>Powered by Server-Sent Events (/api/pollution/stream)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-muted-foreground">
                  This page updates automatically every few seconds.
                </span>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-2">Configured Data Sources</div>
                <div className="flex flex-wrap gap-2">
                  {sources.map((s) => (
                    <Badge
                      key={s.key}
                      variant={s.enabled ? "default" : "secondary"}
                      className={s.enabled ? "bg-primary text-primary-foreground" : undefined}
                    >
                      {s.key}: {s.enabled ? "Enabled" : "Not configured"}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Link href="/live-tracking">
                  <Button size="sm" variant="outline" className="glass-effect bg-transparent">
                    <Activity className="w-4 h-4 mr-2" />
                    Open Live Tracking
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="sm" className="gradient-bg">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Go to Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        <Card className="glass-effect border-primary/20 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Delhi-NCR Pollution Hotspots (Live)</span>
            </CardTitle>
            <CardDescription>Interactive map visualization of current hotspots</CardDescription>
          </CardHeader>
          <CardContent>
            {/* PollutionMap fetches /api/pollution/live if aqiData is not provided */}
            <PollutionMap />
          </CardContent>
        </Card>

        {/* Full live analytics */}
        <Card className="glass-effect border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-primary" />
              <span>Live Pollution Dashboard</span>
            </CardTitle>
            <CardDescription>Real-time readings, trends, and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <LivePollutionDashboard />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
