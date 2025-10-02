"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Car, Factory, Construction, Flame, TrendingUp, TrendingDown } from "lucide-react"

export function SourceBreakdown() {
  const sources = [
    {
      name: "Vehicular Emissions",
      percentage: 42,
      trend: "up",
      change: "+3%",
      icon: Car,
      color: "blue",
      details: "Cars, buses, trucks, motorcycles",
    },
    {
      name: "Industrial Pollution",
      percentage: 28,
      trend: "down",
      change: "-2%",
      icon: Factory,
      color: "orange",
      details: "Manufacturing, power plants, refineries",
    },
    {
      name: "Construction Dust",
      percentage: 18,
      trend: "up",
      change: "+5%",
      icon: Construction,
      color: "yellow",
      details: "Building sites, road construction, demolition",
    },
    {
      name: "Stubble Burning",
      percentage: 12,
      trend: "stable",
      change: "0%",
      icon: Flame,
      color: "red",
      details: "Agricultural waste burning (seasonal)",
    },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "text-blue-500 bg-blue-500/10 border-blue-500/20",
      orange: "text-orange-500 bg-orange-500/10 border-orange-500/20",
      yellow: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
      red: "text-red-500 bg-red-500/10 border-red-500/20",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <div className="space-y-4">
      {/* Donut Chart Visualization */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-slate-800"
            />
            {/* Vehicular - Blue */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="rgb(59 130 246)"
              strokeWidth="8"
              strokeDasharray={`${42 * 2.51} ${(100 - 42) * 2.51}`}
              strokeDashoffset="0"
              className="transition-all duration-1000"
            />
            {/* Industrial - Orange */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="rgb(249 115 22)"
              strokeWidth="8"
              strokeDasharray={`${28 * 2.51} ${(100 - 28) * 2.51}`}
              strokeDashoffset={`-${42 * 2.51}`}
              className="transition-all duration-1000"
            />
            {/* Construction - Yellow */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="rgb(234 179 8)"
              strokeWidth="8"
              strokeDasharray={`${18 * 2.51} ${(100 - 18) * 2.51}`}
              strokeDashoffset={`-${(42 + 28) * 2.51}`}
              className="transition-all duration-1000"
            />
            {/* Stubble Burning - Red */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="rgb(239 68 68)"
              strokeWidth="8"
              strokeDasharray={`${12 * 2.51} ${(100 - 12) * 2.51}`}
              strokeDashoffset={`-${(42 + 28 + 18) * 2.51}`}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold">100%</div>
              <div className="text-sm text-muted-foreground">Total Sources</div>
            </div>
          </div>
        </div>
      </div>

      {/* Source Details */}
      <div className="grid gap-4">
        {sources.map((source, index) => {
          const Icon = source.icon
          const colorClasses = getColorClasses(source.color)

          return (
            <Card key={index} className={`glass-effect border ${colorClasses.split(" ")[2]}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses.split(" ")[1]}`}
                    >
                      <Icon className={`w-5 h-5 ${colorClasses.split(" ")[0]}`} />
                    </div>
                    <div>
                      <h4 className="font-medium">{source.name}</h4>
                      <p className="text-sm text-muted-foreground">{source.details}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <span className={`text-2xl font-bold ${colorClasses.split(" ")[0]}`}>{source.percentage}%</span>
                      {source.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-red-500" />
                      ) : source.trend === "down" ? (
                        <TrendingDown className="w-4 h-4 text-green-500" />
                      ) : null}
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        source.trend === "up"
                          ? "text-red-500 border-red-500/20"
                          : source.trend === "down"
                            ? "text-green-500 border-green-500/20"
                            : "text-muted-foreground"
                      }`}
                    >
                      {source.change}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
