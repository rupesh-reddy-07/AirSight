import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Shield,
  TrendingUp,
  CheckCircle2,
  Clock,
  Car,
  Factory,
  Construction,
  Leaf,
  Users,
  FileText,
  BarChart3,
  ArrowLeft,
  Lightbulb,
  Target,
} from "lucide-react"
import Link from "next/link"

export default function PoliciesPage() {
  const policyRecommendations = [
    {
      id: 1,
      title: "Implement Odd-Even Vehicle Scheme",
      description:
        "Restrict vehicle movement based on license plate numbers during peak pollution hours (6-10 AM, 6-10 PM)",
      category: "Transportation",
      icon: Car,
      priority: "high",
      impactScore: 85,
      expectedReduction: "23-28%",
      timeframe: "Immediate (1-2 weeks)",
      cost: "Low",
      status: "recommended",
      aiConfidence: 94,
      evidence: [
        "Successfully reduced AQI by 25% during previous implementations",
        "Proven effective in Beijing (30% reduction) and Mexico City (20% reduction)",
        "Current vehicular contribution: 42% of total pollution",
      ],
      implementation: [
        "Deploy traffic monitoring systems at key intersections",
        "Launch public awareness campaign 2 weeks before implementation",
        "Coordinate with public transport to increase capacity by 30%",
        "Set up exemptions for emergency vehicles and essential services",
      ],
    },
    {
      id: 2,
      title: "Mandatory Industrial Emission Monitoring",
      description: "Install real-time emission sensors at all industrial units with automated reporting to authorities",
      category: "Industrial",
      icon: Factory,
      priority: "high",
      impactScore: 78,
      expectedReduction: "18-22%",
      timeframe: "Medium-term (3-6 months)",
      cost: "Medium",
      status: "in-progress",
      aiConfidence: 91,
      evidence: [
        "Industrial emissions account for 28% of total pollution",
        "Similar programs in Gujarat reduced industrial pollution by 35%",
        "Real-time monitoring increases compliance by 60%",
      ],
      implementation: [
        "Identify and prioritize 150 high-emission industrial units",
        "Mandate installation of continuous emission monitoring systems (CEMS)",
        "Create centralized dashboard for real-time monitoring",
        "Implement automated penalty system for violations",
      ],
    },
    {
      id: 3,
      title: "Construction Dust Control Mandate",
      description: "Require water spraying, covered material transport, and green barriers at all construction sites",
      category: "Construction",
      icon: Construction,
      priority: "medium",
      impactScore: 68,
      expectedReduction: "12-15%",
      timeframe: "Short-term (1 month)",
      cost: "Low",
      status: "recommended",
      aiConfidence: 88,
      evidence: [
        "Construction dust contributes 18% to PM10 levels",
        "Water spraying reduces dust by 40-50%",
        "Green barriers reduce dust spread by 30%",
      ],
      implementation: [
        "Issue mandatory guidelines for all construction sites",
        "Deploy mobile monitoring teams for surprise inspections",
        "Implement fine structure: ₹50,000 for first violation, ₹2 lakh for repeat",
        "Provide subsidies for dust control equipment to small contractors",
      ],
    },
    {
      id: 4,
      title: "Green Belt Expansion Program",
      description: "Plant 1 million trees along highways, industrial areas, and residential zones over 2 years",
      category: "Environmental",
      icon: Leaf,
      priority: "medium",
      impactScore: 64,
      expectedReduction: "8-12%",
      timeframe: "Long-term (2 years)",
      cost: "High",
      status: "planning",
      aiConfidence: 82,
      evidence: [
        "Trees absorb PM2.5, NO2, and CO2 effectively",
        "Green belts reduce local pollution by 10-15%",
        "Provides long-term sustainable solution",
      ],
      implementation: [
        "Identify 500 hectares of suitable land across Delhi-NCR",
        "Partner with NGOs and community groups for plantation drives",
        "Use native species with high pollution absorption capacity",
        "Implement IoT-based monitoring for tree health and survival rates",
      ],
    },
    {
      id: 5,
      title: "Public Transport Electrification",
      description: "Convert 50% of public buses to electric vehicles within 18 months",
      category: "Transportation",
      icon: Car,
      priority: "high",
      impactScore: 72,
      expectedReduction: "15-18%",
      timeframe: "Medium-term (18 months)",
      cost: "High",
      status: "in-progress",
      aiConfidence: 89,
      evidence: [
        "Electric buses produce zero tailpipe emissions",
        "Public transport accounts for 12% of vehicular pollution",
        "Successful implementation in Shenzhen reduced transport emissions by 45%",
      ],
      implementation: [
        "Procure 2,000 electric buses through government tender",
        "Establish 50 charging stations across Delhi-NCR",
        "Train drivers and maintenance staff on EV operations",
        "Offer incentives for private operators to switch to electric",
      ],
    },
    {
      id: 6,
      title: "Crop Residue Management Subsidy",
      description: "Provide financial incentives to farmers for using crop residue management equipment",
      category: "Agricultural",
      icon: Leaf,
      priority: "critical",
      impactScore: 76,
      expectedReduction: "20-25%",
      timeframe: "Immediate (seasonal)",
      cost: "Medium",
      status: "recommended",
      aiConfidence: 96,
      evidence: [
        "Crop burning contributes 12-15% during October-November",
        "Subsidy programs in Punjab reduced burning by 40%",
        "Alternative uses of crop residue can generate farmer income",
      ],
      implementation: [
        "Provide 80% subsidy on crop residue management equipment",
        "Establish collection centers for crop residue",
        "Create market linkages for biomass-based industries",
        "Deploy satellite monitoring to detect and prevent burning",
      ],
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in-progress":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "recommended":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30"
      case "planning":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getCostColor = (cost: string) => {
    switch (cost) {
      case "High":
        return "text-red-400"
      case "Medium":
        return "text-yellow-400"
      default:
        return "text-green-400"
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="glass-effect border-b border-border/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <Shield className="w-6 h-6 text-primary" />
                <h1 className="text-2xl font-bold gradient-text">Policy Recommendations</h1>
              </div>
            </div>
            <Badge className="glass-effect border-primary/20">AI-Generated Insights</Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Overview Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                <Badge variant="outline" className="glass-effect">
                  Total
                </Badge>
              </div>
              <div className="text-3xl font-bold gradient-text">24</div>
              <div className="text-sm text-muted-foreground mt-1">Policy Recommendations</div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Target className="w-5 h-5 text-orange-400" />
                <Badge variant="outline" className="glass-effect">
                  High Priority
                </Badge>
              </div>
              <div className="text-3xl font-bold text-orange-400">8</div>
              <div className="text-sm text-muted-foreground mt-1">Immediate Action Required</div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="glass-effect">
                  In Progress
                </Badge>
              </div>
              <div className="text-3xl font-bold text-blue-400">5</div>
              <div className="text-sm text-muted-foreground mt-1">Currently Implementing</div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <Badge variant="outline" className="glass-effect">
                  Impact
                </Badge>
              </div>
              <div className="text-3xl font-bold text-green-400">35%</div>
              <div className="text-sm text-muted-foreground mt-1">Expected AQI Reduction</div>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights */}
        <Card className="glass-effect border-primary/20 mb-8">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">AI-Powered Policy Analysis</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our AI analyzes pollution data, weather patterns, successful interventions from global cities, and
                  local implementation feasibility to generate evidence-based policy recommendations. Each
                  recommendation includes impact scores, cost estimates, and detailed implementation roadmaps. The
                  system continuously learns from policy outcomes to improve future suggestions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Policy Recommendations */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="glass-effect bg-transparent border border-border/50">
            <TabsTrigger value="all">All Policies</TabsTrigger>
            <TabsTrigger value="high-impact">High Impact</TabsTrigger>
            <TabsTrigger value="quick-wins">Quick Wins</TabsTrigger>
            <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {policyRecommendations.map((policy) => {
              const Icon = policy.icon
              return (
                <Card key={policy.id} className="glass-effect border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="w-14 h-14 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <CardTitle className="text-xl">{policy.title}</CardTitle>
                            <Badge className={getPriorityColor(policy.priority)}>{policy.priority.toUpperCase()}</Badge>
                            <Badge className={getStatusColor(policy.status)}>{policy.status.toUpperCase()}</Badge>
                          </div>
                          <p className="text-muted-foreground">{policy.description}</p>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-3xl font-bold gradient-text">{policy.impactScore}</div>
                        <div className="text-xs text-muted-foreground">Impact Score</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Key Metrics */}
                      <div className="grid md:grid-cols-4 gap-4">
                        <div className="p-4 glass-effect rounded-lg">
                          <div className="text-sm text-muted-foreground mb-1">Expected Reduction</div>
                          <div className="text-lg font-semibold text-green-400">{policy.expectedReduction}</div>
                        </div>
                        <div className="p-4 glass-effect rounded-lg">
                          <div className="text-sm text-muted-foreground mb-1">Timeframe</div>
                          <div className="text-lg font-semibold">{policy.timeframe}</div>
                        </div>
                        <div className="p-4 glass-effect rounded-lg">
                          <div className="text-sm text-muted-foreground mb-1">Implementation Cost</div>
                          <div className={`text-lg font-semibold ${getCostColor(policy.cost)}`}>{policy.cost}</div>
                        </div>
                        <div className="p-4 glass-effect rounded-lg">
                          <div className="text-sm text-muted-foreground mb-1">AI Confidence</div>
                          <div className="flex items-center space-x-2">
                            <Progress value={policy.aiConfidence} className="flex-1" />
                            <span className="text-sm font-semibold">{policy.aiConfidence}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Evidence */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center space-x-2">
                          <BarChart3 className="w-4 h-4 text-primary" />
                          <span>Supporting Evidence</span>
                        </h4>
                        <ul className="space-y-2">
                          {policy.evidence.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Implementation Steps */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-primary" />
                          <span>Implementation Roadmap</span>
                        </h4>
                        <div className="space-y-2">
                          {policy.implementation.map((step, idx) => (
                            <div key={idx} className="flex items-start space-x-3 p-3 glass-effect rounded-lg">
                              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-xs font-semibold text-primary">{idx + 1}</span>
                              </div>
                              <span className="text-sm text-muted-foreground">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex justify-end space-x-3 pt-4 border-t border-border/50">
                        <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                          <FileText className="w-4 h-4 mr-2" />
                          Download Report
                        </Button>
                        <Button size="sm" className="gradient-bg">
                          <Users className="w-4 h-4 mr-2" />
                          Assign to Team
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>

          <TabsContent value="high-impact" className="space-y-6">
            {policyRecommendations
              .filter((p) => p.impactScore >= 75)
              .map((policy) => {
                const Icon = policy.icon
                return (
                  <Card
                    key={policy.id}
                    className="glass-effect border-primary/20 hover:border-primary/40 transition-all"
                  >
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <CardTitle>{policy.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{policy.description}</p>
                        </div>
                        <div className="text-right ml-auto">
                          <div className="text-2xl font-bold gradient-text">{policy.impactScore}</div>
                          <div className="text-xs text-muted-foreground">Impact</div>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                )
              })}
          </TabsContent>

          <TabsContent value="quick-wins" className="space-y-6">
            {policyRecommendations
              .filter((p) => p.cost === "Low" && p.timeframe.includes("Immediate"))
              .map((policy) => {
                const Icon = policy.icon
                return (
                  <Card
                    key={policy.id}
                    className="glass-effect border-primary/20 hover:border-primary/40 transition-all"
                  >
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <CardTitle>{policy.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{policy.description}</p>
                        </div>
                        <div className="ml-auto flex items-center space-x-2">
                          <Badge className="bg-green-500/20 text-green-400">Quick Win</Badge>
                          <Badge className="bg-green-500/20 text-green-400">{policy.cost} Cost</Badge>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                )
              })}
          </TabsContent>

          <TabsContent value="in-progress" className="space-y-6">
            {policyRecommendations
              .filter((p) => p.status === "in-progress")
              .map((policy) => {
                const Icon = policy.icon
                return (
                  <Card
                    key={policy.id}
                    className="glass-effect border-primary/20 hover:border-primary/40 transition-all"
                  >
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <CardTitle>{policy.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{policy.description}</p>
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-muted-foreground">Implementation Progress</span>
                              <span className="font-semibold">65%</span>
                            </div>
                            <Progress value={65} />
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                )
              })}
          </TabsContent>
        </Tabs>

        {/* Success Stories */}
        <Card className="glass-effect border-primary/20 mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <span>Global Success Stories</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-4 glass-effect rounded-lg">
                <h4 className="font-semibold mb-2">Beijing, China</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Reduced PM2.5 by 35% through vehicle restrictions and industrial monitoring
                </p>
                <Badge variant="outline" className="glass-effect">
                  2013-2020
                </Badge>
              </div>
              <div className="p-4 glass-effect rounded-lg">
                <h4 className="font-semibold mb-2">London, UK</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Ultra Low Emission Zone reduced NO2 levels by 44% in central areas
                </p>
                <Badge variant="outline" className="glass-effect">
                  2019-Present
                </Badge>
              </div>
              <div className="p-4 glass-effect rounded-lg">
                <h4 className="font-semibold mb-2">Los Angeles, USA</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Strict emission standards cut air pollution by 50% over 20 years
                </p>
                <Badge variant="outline" className="glass-effect">
                  2000-2020
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
