import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, Factory, Car, Construction, Flame, Wind, TrendingUp, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function AISourcesPage() {
  // Simulated AI-identified pollution sources data
  const pollutionSources = [
    {
      id: 1,
      type: "Vehicular Emissions",
      icon: Car,
      contribution: 42,
      locations: ["Ring Road", "NH-8", "Outer Ring Road"],
      severity: "high",
      trend: "increasing",
      aiConfidence: 94,
      details: "Heavy traffic congestion during peak hours contributing to PM2.5 and NO2 levels",
    },
    {
      id: 2,
      type: "Industrial Emissions",
      icon: Factory,
      contribution: 28,
      locations: ["Okhla Industrial Area", "Mayapuri", "Narela"],
      severity: "high",
      trend: "stable",
      aiConfidence: 91,
      details: "Manufacturing units and power plants emitting SO2 and particulate matter",
    },
    {
      id: 3,
      type: "Construction Dust",
      icon: Construction,
      contribution: 18,
      locations: ["Dwarka", "Noida Extension", "Gurgaon Sector 82"],
      severity: "medium",
      trend: "increasing",
      aiConfidence: 88,
      details: "Multiple construction sites generating dust and PM10 particles",
    },
    {
      id: 4,
      type: "Agricultural Burning",
      icon: Flame,
      contribution: 12,
      locations: ["Punjab Border", "Haryana Border", "Western NCR"],
      severity: "critical",
      trend: "seasonal",
      aiConfidence: 96,
      details: "Crop residue burning in neighboring states affecting air quality",
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "high":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      default:
        return "bg-green-500/20 text-green-400 border-green-500/30"
    }
  }

  const getTrendIcon = (trend: string) => {
    if (trend === "increasing") return <TrendingUp className="w-4 h-4 text-red-400" />
    if (trend === "seasonal") return <Wind className="w-4 h-4 text-orange-400" />
    return <AlertTriangle className="w-4 h-4 text-yellow-400" />
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="glass-effect border-b border-border/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                ← Back
              </Link>
              <div className="flex items-center space-x-2">
                <Brain className="w-6 h-6 text-primary" />
                <h1 className="text-2xl font-bold gradient-text">AI Source Identification</h1>
              </div>
            </div>
            <Badge className="glass-effect border-primary/20">Live Analysis</Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Overview Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Total Sources Identified</div>
              <div className="text-3xl font-bold gradient-text">247</div>
              <div className="text-xs text-muted-foreground mt-1">Across Delhi-NCR</div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-2">AI Confidence</div>
              <div className="text-3xl font-bold gradient-text">92%</div>
              <div className="text-xs text-muted-foreground mt-1">Average accuracy</div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Critical Sources</div>
              <div className="text-3xl font-bold text-red-400">18</div>
              <div className="text-xs text-muted-foreground mt-1">Require immediate action</div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Last Updated</div>
              <div className="text-3xl font-bold text-green-400">Live</div>
              <div className="text-xs text-muted-foreground mt-1">Real-time monitoring</div>
            </CardContent>
          </Card>
        </div>

        {/* AI Analysis Info */}
        <Card className="glass-effect border-primary/20 mb-8">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">How AI Identifies Pollution Sources</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our advanced machine learning models analyze data from 100+ monitoring stations, satellite imagery,
                  traffic patterns, industrial activity reports, and weather conditions. The AI cross-references
                  multiple data sources to identify pollution hotspots, categorize emission types, and predict source
                  contributions with high accuracy. The system updates every 15 minutes to provide real-time insights.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pollution Sources Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold mb-4">Major Pollution Sources</h2>
          {pollutionSources.map((source) => {
            const Icon = source.icon
            return (
              <Card key={source.id} className="glass-effect border-primary/20 hover:border-primary/40 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 gradient-bg rounded-lg flex items-center justify-center">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">{source.type}</CardTitle>
                        <div className="flex items-center space-x-3">
                          <Badge className={getSeverityColor(source.severity)}>{source.severity.toUpperCase()}</Badge>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(source.trend)}
                            <span className="text-sm text-muted-foreground capitalize">{source.trend}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold gradient-text">{source.contribution}%</div>
                      <div className="text-xs text-muted-foreground">Contribution</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">{source.details}</p>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm font-semibold mb-2">Affected Locations</div>
                        <div className="flex flex-wrap gap-2">
                          {source.locations.map((location, idx) => (
                            <Badge key={idx} variant="outline" className="glass-effect">
                              {location}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-semibold mb-2">AI Confidence Score</div>
                        <div className="flex items-center space-x-3">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full gradient-bg" style={{ width: `${source.aiConfidence}%` }} />
                          </div>
                          <span className="text-sm font-semibold">{source.aiConfidence}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                        View Detailed Analysis
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Additional Insights */}
        <Card className="glass-effect border-primary/20 mt-8">
          <CardHeader>
            <CardTitle>AI Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <p className="text-muted-foreground">
                  Implement odd-even vehicle scheme during peak pollution hours to reduce vehicular emissions by 25-30%
                </p>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <p className="text-muted-foreground">
                  Enforce stricter emission norms for industrial units in Okhla and Mayapuri areas
                </p>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <p className="text-muted-foreground">
                  Mandate water sprinkling at construction sites to reduce dust pollution by 40%
                </p>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <p className="text-muted-foreground">
                  Coordinate with neighboring states to implement crop residue management programs
                </p>
              </li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
