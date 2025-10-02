"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"

interface ForecastChartProps {
  detailed?: boolean
}

export function ForecastChart({ detailed = false }: ForecastChartProps) {
  const forecastData = [
    { day: "Today", aqi: 287, trend: "stable", weather: "Cloudy" },
    { day: "Tomorrow", aqi: 312, trend: "up", weather: "Foggy" },
    { day: "Wed", aqi: 298, trend: "down", weather: "Clear" },
    { day: "Thu", aqi: 276, trend: "down", weather: "Windy" },
    { day: "Fri", aqi: 289, trend: "up", weather: "Cloudy" },
    { day: "Sat", aqi: 245, trend: "down", weather: "Rainy" },
    { day: "Sun", aqi: 198, trend: "down", weather: "Clear" },
  ]

  const getAQIColor = (aqi: number) => {
    if (aqi > 300) return "text-red-500 bg-red-500/10 border-red-500/20"
    if (aqi > 200) return "text-orange-500 bg-orange-500/10 border-orange-500/20"
    if (aqi > 150) return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20"
    return "text-green-500 bg-green-500/10 border-green-500/20"
  }

  const maxAQI = Math.max(...forecastData.map((d) => d.aqi))

  return (
    <div className="space-y-4">
      {/* Chart Visualization */}
      <div className="relative h-48 bg-gradient-to-t from-slate-900/50 to-transparent rounded-lg p-4">
        <div className="flex items-end justify-between h-full">
          {forecastData.map((data, index) => (
            <div key={index} className="flex flex-col items-center space-y-2 flex-1">
              {/* Bar */}
              <div className="relative w-8 bg-slate-800 rounded-t-sm" style={{ height: "100%" }}>
                <div
                  className={`absolute bottom-0 w-full rounded-t-sm transition-all duration-500 ${
                    data.aqi > 300
                      ? "bg-red-500"
                      : data.aqi > 200
                        ? "bg-orange-500"
                        : data.aqi > 150
                          ? "bg-yellow-500"
                          : "bg-green-500"
                  }`}
                  style={{ height: `${(data.aqi / maxAQI) * 100}%` }}
                />
                {/* AQI Value */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs font-medium">
                  {data.aqi}
                </div>
                {/* Trend Arrow */}
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                  {data.trend === "up" ? (
                    <TrendingUp className="w-3 h-3 text-red-500" />
                  ) : data.trend === "down" ? (
                    <TrendingDown className="w-3 h-3 text-green-500" />
                  ) : null}
                </div>
              </div>
              {/* Day Label */}
              <div className="text-xs text-muted-foreground">{data.day}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Forecast Cards */}
      {detailed && (
        <div className="grid gap-3">
          {forecastData.slice(0, 3).map((data, index) => (
            <Card key={index} className={`glass-effect border ${getAQIColor(data.aqi).split(" ")[2]}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-sm font-medium">{data.day}</div>
                    <Badge variant="outline" className="text-xs">
                      {data.weather}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`text-lg font-bold ${getAQIColor(data.aqi).split(" ")[0]}`}>{data.aqi}</div>
                    {data.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-red-500" />
                    ) : data.trend === "down" ? (
                      <TrendingDown className="w-4 h-4 text-green-500" />
                    ) : null}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* AI Insights */}
      <Card className="glass-effect border-blue-500/20">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-blue-500" />
            </div>
            <div>
              <h4 className="font-medium mb-1">AI Forecast Insight</h4>
              <p className="text-sm text-muted-foreground">
                Expected AQI spike on Tuesday due to low wind speed and temperature inversion. Weekend rain will
                significantly improve air quality by Sunday.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
