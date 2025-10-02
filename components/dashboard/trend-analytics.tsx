"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

export function TrendAnalytics() {
  const trendData = [
    { zone: "Central Delhi", current: 298, previous: 312, change: -4.5, trend: "down" },
    { zone: "South Delhi", current: 276, previous: 289, change: -4.5, trend: "down" },
    { zone: "North Delhi", current: 334, previous: 298, change: 12.1, trend: "up" },
    { zone: "East Delhi", current: 387, previous: 356, change: 8.7, trend: "up" },
    { zone: "West Delhi", current: 245, previous: 267, change: -8.2, trend: "down" },
    { zone: "Gurgaon", current: 312, previous: 298, change: 4.7, trend: "up" },
    { zone: "Noida", current: 276, previous: 289, change: -4.5, trend: "down" },
    { zone: "Faridabad", current: 289, previous: 276, change: 4.7, trend: "up" },
  ]

  const maxAQI = Math.max(...trendData.map((d) => d.current))

  return (
    <div className="space-y-4">
      {/* Bar Chart */}
      <div className="space-y-3">
        {trendData.map((data, index) => (
          <div key={index} className="flex items-center space-x-4">
            <div className="w-24 text-sm font-medium truncate">{data.zone}</div>
            <div className="flex-1 relative">
              <div className="h-8 bg-slate-800 rounded-lg overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${
                    data.current > 300
                      ? "bg-red-500"
                      : data.current > 200
                        ? "bg-orange-500"
                        : data.current > 150
                          ? "bg-yellow-500"
                          : "bg-green-500"
                  }`}
                  style={{ width: `${(data.current / maxAQI) * 100}%` }}
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-between px-3">
                <span className="text-white text-sm font-medium">{data.current}</span>
                <div className="flex items-center space-x-1">
                  {data.trend === "up" ? (
                    <TrendingUp className="w-3 h-3 text-red-400" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-green-400" />
                  )}
                  <span className={`text-xs ${data.trend === "up" ? "text-red-400" : "text-green-400"}`}>
                    {data.change > 0 ? "+" : ""}
                    {data.change}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Insights */}
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <Card className="glass-effect border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <TrendingDown className="w-8 h-8 text-green-500" />
              <div>
                <h4 className="font-medium text-green-500">Improving Zones</h4>
                <p className="text-sm text-muted-foreground">4 zones showing AQI reduction</p>
                <p className="text-xs text-muted-foreground">South Delhi leading with -8.2% improvement</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect border-red-500/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-8 h-8 text-red-500" />
              <div>
                <h4 className="font-medium text-red-500">Critical Zones</h4>
                <p className="text-sm text-muted-foreground">4 zones with increasing pollution</p>
                <p className="text-xs text-muted-foreground">North Delhi requires immediate attention</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
