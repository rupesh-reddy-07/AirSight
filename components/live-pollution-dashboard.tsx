"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, TrendingDown, TrendingUp, Minus, AlertTriangle, CheckCircle, Info } from "lucide-react"
import { getAQICategory, type PollutionReading } from "@/lib/pollution-data"

interface TrendAnalysis {
  trend: "improving" | "worsening" | "stable"
  change_percentage: number
  message: string
}

interface FeedbackMessage {
  type: "success" | "warning" | "error" | "info"
  message: string
}

interface StreamUpdate {
  timestamp: string
  data: PollutionReading[]
  trend: TrendAnalysis
  feedback: FeedbackMessage[]
}

export function LivePollutionDashboard() {
  const [isConnected, setIsConnected] = useState(false)
  const [currentData, setCurrentData] = useState<PollutionReading[]>([])
  const [trend, setTrend] = useState<TrendAnalysis | null>(null)
  const [feedback, setFeedback] = useState<FeedbackMessage[]>([])
  const [lastUpdate, setLastUpdate] = useState<string>("")
  const eventSourceRef = useRef<EventSource | null>(null)
  const lastStateRef = useRef<number | null>(null)

  useEffect(() => {
    let isMounted = true

    const connect = () => {
      if (!isMounted) return

      // close any prior instance before reconnect
      if (eventSourceRef.current) {
        try {
          eventSourceRef.current.close()
        } catch {}
      }

      const es = new EventSource("/api/pollution/stream")
      eventSourceRef.current = es

      es.onopen = () => {
        console.log("[v0] Connected to pollution data stream")
        setIsConnected(true)
      }

      es.onmessage = (event) => {
        try {
          const update: StreamUpdate = JSON.parse(event.data)
          // console.log("[v0] Received update:", update) // comment noisy log

          setCurrentData(update.data)
          setTrend(update.trend)
          setFeedback(update.feedback)
          setLastUpdate(update.timestamp)
        } catch (error) {
          console.warn("[v0] Error parsing stream data")
        }
      }

      es.onerror = () => {
        if (lastStateRef.current !== es.readyState) {
          console.warn("[v0] SSE connection issue. readyState:", es.readyState)
          lastStateRef.current = es.readyState
        }
        setIsConnected(false)
        if (es.readyState === EventSource.CLOSED) {
          setTimeout(connect, 3000)
        }
      }
    }

    connect()

    // Cleanup on unmount
    return () => {
      isMounted = false
      if (eventSourceRef.current) {
        try {
          eventSourceRef.current.close()
        } catch {}
        eventSourceRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const response = await fetch("/api/pollution/live")
        const result = await response.json()

        if (result.success) {
          setCurrentData(result.data)
        }
      } catch (error) {
        console.error("[v0] Error fetching initial data:", error)
      }
    }

    fetchInitialData()
  }, [])

  const getTrendIcon = (trendType: string) => {
    switch (trendType) {
      case "improving":
        return <TrendingDown className="w-5 h-5 text-green-500" />
      case "worsening":
        return <TrendingUp className="w-5 h-5 text-red-500" />
      default:
        return <Minus className="w-5 h-5 text-yellow-500" />
    }
  }

  const getFeedbackIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      case "error":
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      default:
        return <Info className="w-5 h-5 text-blue-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Live Pollution Tracking</CardTitle>
              <CardDescription>Real-time air quality data from multiple sources</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              {isConnected ? (
                <>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-green-600 dark:text-green-400">Live</span>
                </>
              ) : (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Connecting...</span>
                </>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {lastUpdate && (
            <p className="text-sm text-muted-foreground">Last updated: {new Date(lastUpdate).toLocaleString()}</p>
          )}
        </CardContent>
      </Card>

      {/* Overall Trend */}
      {trend && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {getTrendIcon(trend.trend)}
              <span>Overall Trend</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-lg font-medium">{trend.message}</p>
              <Badge
                variant={
                  trend.trend === "improving" ? "default" : trend.trend === "worsening" ? "destructive" : "secondary"
                }
              >
                {trend.change_percentage > 0 ? "+" : ""}
                {trend.change_percentage.toFixed(1)}% change
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Real-time Feedback Messages */}
      {feedback.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Real-time Alerts</h3>
          {feedback.map((msg, index) => (
            <Alert key={index} variant={msg.type === "error" ? "destructive" : "default"}>
              <div className="flex items-start space-x-2">
                {getFeedbackIcon(msg.type)}
                <AlertDescription className="flex-1">{msg.message}</AlertDescription>
              </div>
            </Alert>
          ))}
        </div>
      )}

      {/* Live Data Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentData.map((reading, index) => {
          const { category, color } = getAQICategory(reading.aqi_value)

          return (
            <Card key={index} className="relative overflow-hidden">
              <div
                className="absolute top-0 left-0 w-1 h-full"
                style={{
                  backgroundColor: color,
                }}
              />
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{reading.location_name}</CardTitle>
                <CardDescription className="text-xs">
                  {new Date(reading.timestamp).toLocaleTimeString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold">{reading.aqi_value}</span>
                  <Badge
                    style={{
                      backgroundColor: color,
                      color: "white",
                    }}
                  >
                    {category}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">PM2.5:</span>
                    <span className="ml-1 font-medium">{reading.pm25.toFixed(1)}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">PM10:</span>
                    <span className="ml-1 font-medium">{reading.pm10.toFixed(1)}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">NO₂:</span>
                    <span className="ml-1 font-medium">{reading.no2.toFixed(1)}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">O₃:</span>
                    <span className="ml-1 font-medium">{reading.o3.toFixed(1)}</span>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground">Source: {reading.source}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {currentData.length === 0 && !isConnected && (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center space-y-2">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-muted-foreground" />
              <p className="text-muted-foreground">Loading pollution data...</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
