"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, Wifi, WifiOff, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ApiStatus {
  name: string
  status: "connected" | "disconnected" | "checking"
  lastUpdate?: string
  dataPoints?: number
}

export function LiveDataFetcher() {
  const [apiStatuses, setApiStatuses] = useState<ApiStatus[]>([
    { name: "WAQI", status: "checking" },
    { name: "OpenWeatherMap", status: "checking" },
    { name: "IQAir", status: "checking" },
  ])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastFetch, setLastFetch] = useState<Date | null>(null)

  const fetchLiveData = async () => {
    setIsRefreshing(true)
    try {
      const response = await fetch("/api/pollution/live")
      const result = await response.json()

      if (result.success) {
        const sources = result.sources || []
        setApiStatuses([
          {
            name: "WAQI",
            status: sources.includes("waqi") ? "connected" : "disconnected",
            lastUpdate: result.timestamp,
            dataPoints: result.data.filter((d: any) => d.source === "waqi").length,
          },
          {
            name: "OpenWeatherMap",
            status: sources.includes("openweathermap") ? "connected" : "disconnected",
            lastUpdate: result.timestamp,
            dataPoints: result.data.filter((d: any) => d.source === "openweathermap").length,
          },
          {
            name: "IQAir",
            status: sources.includes("iqair") ? "connected" : "disconnected",
            lastUpdate: result.timestamp,
            dataPoints: result.data.filter((d: any) => d.source === "iqair").length,
          },
        ])
        setLastFetch(new Date())
      } else {
        setApiStatuses([
          { name: "WAQI", status: "disconnected" },
          { name: "OpenWeatherMap", status: "disconnected" },
          { name: "IQAir", status: "disconnected" },
        ])
      }
    } catch (error) {
      console.error("[v0] Error fetching live data:", error)
      setApiStatuses([
        { name: "WAQI", status: "disconnected" },
        { name: "OpenWeatherMap", status: "disconnected" },
        { name: "IQAir", status: "disconnected" },
      ])
    } finally {
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    fetchLiveData()
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchLiveData, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <Card className="glass-effect border-primary/20">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium">Live Data Sources</span>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={fetchLiveData}
            disabled={isRefreshing}
            className="glass-effect bg-transparent"
          >
            <RefreshCw className={`w-3 h-3 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {apiStatuses.map((api) => (
            <div key={api.name} className="flex flex-col items-center space-y-2 p-3 glass-effect rounded-lg">
              {api.status === "connected" ? (
                <Wifi className="w-5 h-5 text-green-500" />
              ) : api.status === "disconnected" ? (
                <WifiOff className="w-5 h-5 text-red-500" />
              ) : (
                <RefreshCw className="w-5 h-5 text-yellow-500 animate-spin" />
              )}
              <div className="text-center">
                <div className="text-xs font-medium">{api.name}</div>
                {api.dataPoints !== undefined && (
                  <div className="text-xs text-muted-foreground">{api.dataPoints} locations</div>
                )}
              </div>
              <Badge
                variant={api.status === "connected" ? "default" : "secondary"}
                className={`text-xs ${
                  api.status === "connected"
                    ? "bg-green-500/20 text-green-500 border-green-500/20"
                    : api.status === "disconnected"
                      ? "bg-red-500/20 text-red-500 border-red-500/20"
                      : "bg-yellow-500/20 text-yellow-500 border-yellow-500/20"
                }`}
              >
                {api.status}
              </Badge>
            </div>
          ))}
        </div>

        {lastFetch && (
          <div className="mt-4 flex items-center justify-center space-x-2 text-xs text-muted-foreground">
            <CheckCircle2 className="w-3 h-3 text-green-500" />
            <span>Last updated: {lastFetch.toLocaleTimeString()}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
