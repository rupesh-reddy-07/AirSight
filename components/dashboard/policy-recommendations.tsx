"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, AlertTriangle, TrendingUp, Zap } from "lucide-react"

export function PolicyRecommendations() {
  const recommendations = [
    {
      id: 1,
      title: "Implement Odd-Even Vehicle Policy",
      description: "Restrict vehicle movement based on license plate numbers during peak pollution days",
      impact: "High",
      urgency: "Immediate",
      effectiveness: "85%",
      cost: "Low",
      timeframe: "1-2 weeks",
      status: "recommended",
      category: "Traffic Management",
    },
    {
      id: 2,
      title: "Enhance Industrial Emission Monitoring",
      description: "Deploy real-time monitoring systems at major industrial units with automated alerts",
      impact: "High",
      urgency: "High",
      effectiveness: "78%",
      cost: "Medium",
      timeframe: "2-3 months",
      status: "in-progress",
      category: "Industrial Control",
    },
    {
      id: 3,
      title: "Construction Dust Control Mandate",
      description: "Enforce water spraying and covering requirements for all construction sites",
      impact: "Medium",
      urgency: "Medium",
      effectiveness: "65%",
      cost: "Low",
      timeframe: "2-4 weeks",
      status: "recommended",
      category: "Construction Regulation",
    },
    {
      id: 4,
      title: "Promote Electric Vehicle Adoption",
      description: "Subsidies and infrastructure development for electric vehicles and charging stations",
      impact: "Very High",
      urgency: "Medium",
      effectiveness: "92%",
      cost: "High",
      timeframe: "6-12 months",
      status: "planning",
      category: "Long-term Strategy",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "recommended":
        return "text-blue-500 bg-blue-500/10 border-blue-500/20"
      case "in-progress":
        return "text-orange-500 bg-orange-500/10 border-orange-500/20"
      case "planning":
        return "text-purple-500 bg-purple-500/10 border-purple-500/20"
      default:
        return "text-gray-500 bg-gray-500/10 border-gray-500/20"
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "Very High":
        return "text-green-500"
      case "High":
        return "text-blue-500"
      case "Medium":
        return "text-yellow-500"
      default:
        return "text-gray-500"
    }
  }

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case "Immediate":
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      case "High":
        return <Clock className="w-4 h-4 text-orange-500" />
      default:
        return <Clock className="w-4 h-4 text-blue-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Recommendations</p>
                <p className="text-3xl font-bold text-blue-500">12</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Implementation</p>
                <p className="text-3xl font-bold text-orange-500">5</p>
              </div>
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Effectiveness</p>
                <p className="text-3xl font-bold text-green-500">78%</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI-Generated Recommendations */}
      <Card className="glass-effect border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>AI-Generated Policy Recommendations</span>
            <Badge className="gradient-bg">Powered by AI</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recommendations.map((rec) => (
              <Card key={rec.id} className={`glass-effect border ${getStatusColor(rec.status).split(" ")[2]}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold">{rec.title}</h3>
                        {getUrgencyIcon(rec.urgency)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">
                          {rec.category}
                        </Badge>
                        <Badge variant="outline" className={`text-xs ${getStatusColor(rec.status)}`}>
                          {rec.status.replace("-", " ")}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-5 gap-4 mb-4">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Impact</p>
                      <p className={`font-semibold ${getImpactColor(rec.impact)}`}>{rec.impact}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Effectiveness</p>
                      <p className="font-semibold text-green-500">{rec.effectiveness}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Cost</p>
                      <p className="font-semibold">{rec.cost}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Timeframe</p>
                      <p className="font-semibold">{rec.timeframe}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Urgency</p>
                      <p className="font-semibold">{rec.urgency}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="gradient-bg">
                      Implement
                    </Button>
                    <Button size="sm" variant="outline" className="glass-effect bg-transparent">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" className="glass-effect bg-transparent">
                      Schedule Review
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
