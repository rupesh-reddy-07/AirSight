"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Shield, Home, Cast as Mask, Leaf, AlertTriangle } from "lucide-react"

interface HealthRecommendationsProps {
  aqi: number
}

export function HealthRecommendations({ aqi }: HealthRecommendationsProps) {
  const getRecommendations = (aqi: number) => {
    if (aqi > 300) {
      return [
        {
          icon: AlertTriangle,
          title: "Stay Indoors",
          description: "Avoid all outdoor activities. Keep windows and doors closed.",
          priority: "critical",
        },
        {
          icon: Mask,
          title: "N95 Mask Required",
          description: "Wear N95 or P100 masks if you must go outside.",
          priority: "critical",
        },
        {
          icon: Home,
          title: "Use Air Purifiers",
          description: "Run air purifiers on high setting. Create a clean room.",
          priority: "high",
        },
        {
          icon: Heart,
          title: "Monitor Health",
          description: "Watch for breathing difficulties. Seek medical help if needed.",
          priority: "high",
        },
      ]
    } else if (aqi > 200) {
      return [
        {
          icon: Shield,
          title: "Limit Outdoor Time",
          description: "Reduce outdoor activities, especially exercise.",
          priority: "high",
        },
        {
          icon: Mask,
          title: "Wear Masks",
          description: "Use N95 masks when going outside.",
          priority: "high",
        },
        {
          icon: Home,
          title: "Keep Windows Closed",
          description: "Maintain indoor air quality with purifiers.",
          priority: "medium",
        },
        {
          icon: Leaf,
          title: "Stay Hydrated",
          description: "Drink plenty of water and avoid strenuous activities.",
          priority: "medium",
        },
      ]
    } else {
      return [
        {
          icon: Shield,
          title: "Sensitive Groups Caution",
          description: "Children, elderly, and those with respiratory issues should limit outdoor time.",
          priority: "medium",
        },
        {
          icon: Mask,
          title: "Consider Masks",
          description: "Masks recommended for sensitive individuals.",
          priority: "low",
        },
        {
          icon: Leaf,
          title: "Reduce Outdoor Exercise",
          description: "Consider indoor alternatives for intense workouts.",
          priority: "low",
        },
      ]
    }
  }

  const recommendations = getRecommendations(aqi)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "text-red-500 bg-red-500/10 border-red-500/20"
      case "high":
        return "text-orange-500 bg-orange-500/10 border-orange-500/20"
      case "medium":
        return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20"
      default:
        return "text-blue-500 bg-blue-500/10 border-blue-500/20"
    }
  }

  return (
    <Card className="glass-effect border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Heart className="w-5 h-5 text-primary" />
          <span>Health Recommendations</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((rec, index) => {
          const Icon = rec.icon
          const colorClasses = getPriorityColor(rec.priority)

          return (
            <div
              key={index}
              className={`p-4 rounded-lg border ${colorClasses.split(" ")[1]} ${colorClasses.split(" ")[2]}`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses.split(" ")[1]}`}>
                  <Icon className={`w-5 h-5 ${colorClasses.split(" ")[0]}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium">{rec.title}</h4>
                    <Badge variant="outline" className={`text-xs ${colorClasses}`}>
                      {rec.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                </div>
              </div>
            </div>
          )
        })}

        {/* Additional Tips */}
        <div className="mt-6 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <h4 className="font-medium text-blue-500 mb-2">Quick Tips</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Check AQI before planning outdoor activities</li>
            <li>• Keep emergency medications handy</li>
            <li>• Consider indoor plants for natural air purification</li>
            <li>• Stay informed about pollution forecasts</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
