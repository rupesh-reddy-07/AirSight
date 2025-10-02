"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { getAQICategory } from "@/lib/pollution-data"

interface AQIReading {
  location_name: string
  aqi_value: number
  pm25: number
  pm10: number
  created_at: string
}

export function RealTimeAQICard() {
  const [delhiAQI, setDelhiAQI] = useState<AQIReading | null>(null)
  const [trend, setTrend] = useState<"up" | "down" | "stable">("stable")
  const prevAQIRef = useRef<number | null>(null)

  useEffect(() => {
    const fetchDelhiAQI = async () => {
      try {
        const response = await fetch("/api/pollution/live")
        const result = await response.json()

        if (result.success && result.data.length > 0) {
          const delhiLocations = result.data.filter((d: any) =>
            ["Connaught Place", "Anand Vihar", "RK Puram", "Dwarka", "Rohini"].includes(d.location_name),
          )

          if (delhiLocations.length > 0) {
            const avgAQI = delhiLocations.reduce((sum: number, d: any) => sum + d.aqi_value, 0) / delhiLocations.length
            const avgPM25 = delhiLocations.reduce((sum: number, d: any) => sum + d.pm25, 0) / delhiLocations.length
            const avgPM10 = delhiLocations.reduce((sum: number, d: any) => sum + d.pm10, 0) / delhiLocations.length

            const nextAQI = Math.round(avgAQI)
            const prevAQI = prevAQIRef.current

            if (prevAQI !== null) {
              if (nextAQI > prevAQI) setTrend("up")
              else if (nextAQI < prevAQI) setTrend("down")
              else setTrend("stable")
            }

            prevAQIRef.current = nextAQI

            setDelhiAQI({
              location_name: "Delhi (Average)",
              aqi_value: nextAQI,
              pm25: avgPM25,
              pm10: avgPM10,
              created_at: result.timestamp,
            })
          }
        }
      } catch (error) {
        console.error("[v0] Error fetching Delhi AQI:", error)
      }
    }

    fetchDelhiAQI()
    const interval = setInterval(fetchDelhiAQI, 60000) // Update every minute
    return () => clearInterval(interval)
  }, [])

  if (!delhiAQI) {
    return (
      <Card className="glass-effect border-primary/20">
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-muted rounded w-1/2 mb-4"></div>
            <div className="h-12 bg-muted rounded w-3/4"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const { category, color, healthMessage } = getAQICategory(delhiAQI.aqi_value)

  return (
    <Card className="glass-effect border-primary/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10" style={{ backgroundColor: color }}>
        <div className="absolute inset-0 animate-pulse"></div>
      </div>
      <CardContent className="p-6 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-muted-foreground">Delhi Current AQI</p>
            <div className="flex items-center space-x-2 mt-1">
              <p className="text-4xl font-bold" style={{ color }}>
                {delhiAQI.aqi_value}
              </p>
              {trend === "up" ? (
                <TrendingUp className="w-5 h-5 text-red-500" />
              ) : trend === "down" ? (
                <TrendingDown className="w-5 h-5 text-green-500" />
              ) : (
                <Minus className="w-5 h-5 text-yellow-500" />
              )}
            </div>
            <Badge className="mt-2" style={{ backgroundColor: color, color: "white" }}>
              {category}
            </Badge>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground mb-2">Pollutants</div>
            <div className="space-y-1">
              <div className="text-sm">
                <span className="text-muted-foreground">PM2.5:</span>
                <span className="ml-2 font-semibold">{delhiAQI.pm25.toFixed(1)}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">PM10:</span>
                <span className="ml-2 font-semibold">{delhiAQI.pm10.toFixed(1)}</span>
              </div>
            </div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">{healthMessage}</p>
        <div className="mt-3 flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground">
            Updated: {new Date(delhiAQI.created_at).toLocaleTimeString()}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
