"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MapPin, AlertTriangle, MessageCircle, Globe, Navigation, LogOut, User, ArrowLeft } from "lucide-react"
import { AQIDisplay } from "@/components/citizen/aqi-display"
import { HealthRecommendations } from "@/components/citizen/health-recommendations"
import { PollutionReporter } from "@/components/citizen/pollution-reporter"
import { AwarenessHub } from "@/components/citizen/awareness-hub"
import { AIChatWidget } from "@/components/citizen/ai-chat-widget"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface CitizenClientProps {
  user: any
  profile: any
  aqiData: any[]
}

export function CitizenClient({ user, profile, aqiData }: CitizenClientProps) {
  const [location, setLocation] = useState("New Delhi, India")
  const [isLocationDetecting, setIsLocationDetecting] = useState(false)
  const router = useRouter()

  const currentAQI =
    aqiData.length > 0 ? Math.round(aqiData.reduce((sum, item) => sum + item.aqi_value, 0) / aqiData.length) : 287
  const aqiStatus = currentAQI > 300 ? "Hazardous" : currentAQI > 200 ? "Very Unhealthy" : "Unhealthy"

  const detectLocation = () => {
    setIsLocationDetecting(true)
    // Simulate location detection
    setTimeout(() => {
      setLocation("Connaught Place, New Delhi")
      setIsLocationDetecting(false)
    }, 2000)
  }

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile-First Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-border/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-lg font-bold gradient-text">AirSight</span>
                  <Badge variant="outline" className="ml-2 text-xs glass-effect border-primary/20">
                    Citizen Portal
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" className="gradient-bg" onClick={() => window.open("/chat", "_blank")}>
                <MessageCircle className="w-4 h-4 mr-2" />
                AI Assistant
              </Button>
              {user ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground hidden sm:inline">
                    {profile?.full_name || user.email}
                  </span>
                  <Button variant="outline" size="sm" onClick={handleLogout} className="glass-effect bg-transparent">
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Link href="/auth/login">
                  <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                    <User className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Location Input */}
        <Card className="glass-effect border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your location"
                className="flex-1 glass-effect bg-transparent"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={detectLocation}
                disabled={isLocationDetecting}
                className="glass-effect bg-transparent"
              >
                {isLocationDetecting ? (
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Navigation className="w-4 h-4" />
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Live AQI Display */}
        <AQIDisplay aqi={currentAQI} status={aqiStatus} location={location} />

        {/* Quick Health Alert */}
        <Card className="glass-effect border-red-500/20 bg-red-500/5">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-500 mb-1">Health Alert</h3>
                <p className="text-sm text-muted-foreground">
                  Air quality is very unhealthy. Avoid outdoor activities and keep windows closed. Use air purifiers
                  indoors.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid gap-6">
          {/* Health Recommendations */}
          <HealthRecommendations aqi={currentAQI} />

          {/* Report Pollution - Only show if user is authenticated */}
          {user && <PollutionReporter user={user} />}

          {/* Awareness Hub */}
          <AwarenessHub />
        </div>

        {/* AI Chat Widget */}
        <AIChatWidget user={user} />
      </div>
    </div>
  )
}
