"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Brain, Zap } from "lucide-react"

export function ForecastReview() {
  const [autoApproval, setAutoApproval] = useState(false)

  const forecasts = [
    {
      id: "FC-2025-001",
      date: "2025-01-16",
      region: "Central Delhi",
      predictedAQI: 312,
      confidence: 87,
      trend: "up",
      factors: ["Low wind speed", "Temperature inversion", "Increased vehicular traffic"],
      status: "pending",
      aiRecommendation: "Issue health advisory for sensitive groups",
    },
    {
      id: "FC-2025-002",
      date: "2025-01-17",
      region: "Gurgaon",
      predictedAQI: 289,
      confidence: 92,
      trend: "down",
      factors: ["Expected rainfall", "Improved wind conditions"],
      status: "approved",
      aiRecommendation: "Moderate improvement expected",
    },
    {
      id: "FC-2025-003",
      date: "2025-01-18",
      region: "Noida",
      predictedAQI: 356,
      confidence: 78,
      trend: "up",
      factors: ["Stubble burning reports", "Stagnant air conditions"],
      status: "flagged",
      aiRecommendation: "Consider emergency measures",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-orange-500 bg-orange-500/10 border-orange-500/20"
      case "approved":
        return "text-green-500 bg-green-500/10 border-green-500/20"
      case "flagged":
        return "text-red-500 bg-red-500/10 border-red-500/20"
      default:
        return "text-gray-500 bg-gray-500/10 border-gray-500/20"
    }
  }

  const getAQIColor = (aqi: number) => {
    if (aqi > 300) return "text-red-500"
    if (aqi > 200) return "text-orange-500"
    if (aqi > 150) return "text-yellow-500"
    return "text-green-500"
  }

  const handleApprove = (forecastId: string) => {
    console.log(`Approving forecast ${forecastId}`)
  }

  const handleFlag = (forecastId: string) => {
    console.log(`Flagging forecast ${forecastId}`)
  }

  return (
    <div className="space-y-6">
      {/* Forecast Settings */}
      <Card className="glass-effect border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="w-5 h-5 text-primary" />
            <span>AI Forecast Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Auto-approve High Confidence Forecasts</h4>
              <p className="text-sm text-muted-foreground">
                Automatically approve forecasts with confidence level above 90%
              </p>
            </div>
            <Switch checked={autoApproval} onCheckedChange={setAutoApproval} />
          </div>
          <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-border/50">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-500">85%</p>
              <p className="text-sm text-muted-foreground">Average Accuracy</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-500">156</p>
              <p className="text-sm text-muted-foreground">Forecasts This Month</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">12</p>
              <p className="text-sm text-muted-foreground">Pending Review</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Forecast Reviews */}
      <div className="space-y-4">
        {forecasts.map((forecast) => (
          <Card key={forecast.id} className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold">{forecast.id}</h3>
                    <Badge variant="outline" className={getStatusColor(forecast.status)}>
                      {forecast.status}
                    </Badge>
                    <Badge variant="outline" className="border-blue-500/20 text-blue-500">
                      {forecast.confidence}% confidence
                    </Badge>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Date: </span>
                      <span>{new Date(forecast.date).toLocaleDateString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Region: </span>
                      <span>{forecast.region}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-muted-foreground">Predicted AQI: </span>
                      <span className={`font-bold ${getAQIColor(forecast.predictedAQI)}`}>{forecast.predictedAQI}</span>
                      {forecast.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-red-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-green-500" />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {/* Contributing Factors */}
                <div>
                  <h4 className="font-medium mb-2">Contributing Factors</h4>
                  <div className="flex flex-wrap gap-2">
                    {forecast.factors.map((factor, index) => (
                      <Badge key={index} variant="outline" className="glass-effect">
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="flex items-start space-x-3">
                    <Brain className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-500 mb-1">AI Recommendation</h4>
                      <p className="text-sm text-muted-foreground">{forecast.aiRecommendation}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                {forecast.status === "pending" && (
                  <div className="flex space-x-2 pt-2">
                    <Button
                      size="sm"
                      className="bg-green-500 hover:bg-green-600"
                      onClick={() => handleApprove(forecast.id)}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve Forecast
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleFlag(forecast.id)}>
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Flag for Review
                    </Button>
                    <Button size="sm" variant="outline" className="glass-effect bg-transparent">
                      <Zap className="w-4 h-4 mr-2" />
                      Send Alert
                    </Button>
                  </div>
                )}

                {forecast.status === "approved" && (
                  <div className="flex items-center space-x-2 pt-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-500">Forecast approved and published</span>
                  </div>
                )}

                {forecast.status === "flagged" && (
                  <div className="flex items-center space-x-2 pt-2">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-red-500">Requires manual review</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
