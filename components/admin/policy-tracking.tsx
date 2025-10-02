"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Shield, TrendingUp, Calendar, Users, CheckCircle, Clock, AlertTriangle } from "lucide-react"

export function PolicyTracking() {
  const policies = [
    {
      id: "POL-2025-001",
      title: "Odd-Even Vehicle Policy",
      description: "Restrict vehicle movement based on license plate numbers during high pollution days",
      status: "active",
      implementation: 85,
      effectiveness: 23,
      startDate: "2025-01-10",
      endDate: "2025-01-20",
      affectedAreas: ["Central Delhi", "South Delhi", "North Delhi"],
      compliance: 78,
      violations: 156,
    },
    {
      id: "POL-2025-002",
      title: "Construction Dust Control",
      description: "Mandatory water spraying and covering at all construction sites",
      status: "active",
      implementation: 92,
      effectiveness: 18,
      startDate: "2025-01-01",
      endDate: "2025-03-31",
      affectedAreas: ["Gurgaon", "Noida", "Faridabad"],
      compliance: 89,
      violations: 23,
    },
    {
      id: "POL-2025-003",
      title: "Industrial Emission Monitoring",
      description: "Real-time monitoring of industrial emissions with automated alerts",
      status: "planning",
      implementation: 45,
      effectiveness: 0,
      startDate: "2025-02-01",
      endDate: "2025-12-31",
      affectedAreas: ["Industrial Areas"],
      compliance: 0,
      violations: 0,
    },
    {
      id: "POL-2025-004",
      title: "Public Transport Incentives",
      description: "Reduced fares and improved services to encourage public transport usage",
      status: "completed",
      implementation: 100,
      effectiveness: 31,
      startDate: "2024-12-01",
      endDate: "2024-12-31",
      affectedAreas: ["All Delhi-NCR"],
      compliance: 95,
      violations: 8,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-500 bg-green-500/10 border-green-500/20"
      case "planning":
        return "text-blue-500 bg-blue-500/10 border-blue-500/20"
      case "completed":
        return "text-purple-500 bg-purple-500/10 border-purple-500/20"
      case "paused":
        return "text-orange-500 bg-orange-500/10 border-orange-500/20"
      default:
        return "text-gray-500 bg-gray-500/10 border-gray-500/20"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4" />
      case "planning":
        return <Clock className="w-4 h-4" />
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "paused":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Policy Overview */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-green-500" />
            </div>
            <p className="text-2xl font-bold text-green-500">2</p>
            <p className="text-sm text-muted-foreground">Active Policies</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-blue-500">1</p>
            <p className="text-sm text-muted-foreground">In Planning</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-purple-500" />
            </div>
            <p className="text-2xl font-bold text-purple-500">24%</p>
            <p className="text-sm text-muted-foreground">Avg. Effectiveness</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-orange-500" />
            </div>
            <p className="text-2xl font-bold text-orange-500">83%</p>
            <p className="text-sm text-muted-foreground">Avg. Compliance</p>
          </CardContent>
        </Card>
      </div>

      {/* Policy Details */}
      <div className="space-y-4">
        {policies.map((policy) => (
          <Card key={policy.id} className="glass-effect border-primary/20">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <CardTitle className="text-lg">{policy.title}</CardTitle>
                    <Badge variant="outline" className={getStatusColor(policy.status)}>
                      {getStatusIcon(policy.status)}
                      <span className="ml-1">{policy.status}</span>
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{policy.description}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress Metrics */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Implementation Progress</span>
                    <span className="text-sm text-muted-foreground">{policy.implementation}%</span>
                  </div>
                  <Progress value={policy.implementation} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Compliance Rate</span>
                    <span className="text-sm text-muted-foreground">{policy.compliance}%</span>
                  </div>
                  <Progress value={policy.compliance} className="h-2" />
                </div>
              </div>

              {/* Policy Details Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border/50">
                <div>
                  <p className="text-xs text-muted-foreground">Start Date</p>
                  <p className="text-sm font-medium">{new Date(policy.startDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">End Date</p>
                  <p className="text-sm font-medium">{new Date(policy.endDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Effectiveness</p>
                  <p className="text-sm font-medium text-green-500">-{policy.effectiveness}% AQI</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Violations</p>
                  <p className="text-sm font-medium text-red-500">{policy.violations}</p>
                </div>
              </div>

              {/* Affected Areas */}
              <div>
                <p className="text-sm font-medium mb-2">Affected Areas</p>
                <div className="flex flex-wrap gap-2">
                  {policy.affectedAreas.map((area, index) => (
                    <Badge key={index} variant="outline" className="glass-effect">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2 pt-2">
                <Button size="sm" variant="outline" className="glass-effect bg-transparent">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
                <Button size="sm" variant="outline" className="glass-effect bg-transparent">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Review
                </Button>
                {policy.status === "active" && (
                  <Button size="sm" variant="outline" className="glass-effect bg-transparent">
                    <Shield className="w-4 h-4 mr-2" />
                    Modify Policy
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
