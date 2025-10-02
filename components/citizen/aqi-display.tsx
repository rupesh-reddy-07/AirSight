"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, RefreshCw, Share } from "lucide-react"

interface AQIDisplayProps {
  aqi: number
  status: string
  location: string
}

export function AQIDisplay({ aqi, status, location }: AQIDisplayProps) {
  const getAQIColor = (aqi: number) => {
    if (aqi > 300) return { bg: "bg-red-500", text: "text-red-500", ring: "ring-red-500/20" }
    if (aqi > 200) return { bg: "bg-orange-500", text: "text-orange-500", ring: "ring-orange-500/20" }
    if (aqi > 150) return { bg: "bg-yellow-500", text: "text-yellow-500", ring: "ring-yellow-500/20" }
    if (aqi > 100) return { bg: "bg-blue-500", text: "text-blue-500", ring: "ring-blue-500/20" }
    return { bg: "bg-green-500", text: "text-green-500", ring: "ring-green-500/20" }
  }

  const colors = getAQIColor(aqi)

  const getHealthMessage = (aqi: number) => {
    if (aqi > 300) return "Hazardous - Health emergency. Everyone should avoid all outdoor exertion."
    if (aqi > 200) return "Very Unhealthy - Health alert. Everyone may experience serious health effects."
    if (aqi > 150) return "Unhealthy - Everyone may begin to experience health effects."
    if (aqi > 100) return "Unhealthy for Sensitive Groups - Sensitive people should limit outdoor exertion."
    return "Good - Air quality is satisfactory for most people."
  }

  return (
    <Card className={`glass-effect border-2 ${colors.ring} relative overflow-hidden`}>
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className={`w-full h-full ${colors.bg} animate-pulse-slow`} />
      </div>

      <CardContent className="p-6 relative">
        <div className="text-center space-y-4">
          {/* Location */}
          <div className="flex items-center justify-center space-x-2">
            <Badge variant="outline" className="glass-effect border-primary/20">
              {location}
            </Badge>
            <Badge className="gradient-bg">Live</Badge>
          </div>

          {/* Main AQI Display */}
          <div className="relative">
            <div className={`text-6xl md:text-8xl font-bold ${colors.text} mb-2`}>{aqi}</div>
            <div className="text-xl font-semibold mb-2">{status}</div>

            {/* Circular Progress Ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg className="w-32 h-32 md:w-40 md:h-40 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-slate-800"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={`${(aqi / 500) * 283} 283`}
                  className={colors.text}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Health Message */}
          <div className="p-4 rounded-lg bg-black/20 border border-white/10">
            <p className="text-sm text-muted-foreground">{getHealthMessage(aqi)}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="sm" variant="outline" className="glass-effect bg-transparent">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button size="sm" variant="outline" className="glass-effect bg-transparent">
              <TrendingUp className="w-4 h-4 mr-2" />
              7-Day Forecast
            </Button>
            <Button size="sm" variant="outline" className="glass-effect bg-transparent">
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>

          {/* Last Updated */}
          <p className="text-xs text-muted-foreground">Last updated: 2 minutes ago</p>
        </div>
      </CardContent>
    </Card>
  )
}
