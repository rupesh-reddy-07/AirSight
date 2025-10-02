"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Leaf, Lightbulb, BookOpen, Users, ExternalLink } from "lucide-react"

export function AwarenessHub() {
  const tips = [
    {
      category: "Indoor Air Quality",
      title: "Create a Clean Room",
      description: "Designate one room with air purifier, sealed windows, and minimal outdoor air exchange.",
      icon: "🏠",
    },
    {
      category: "Outdoor Protection",
      title: "Timing Matters",
      description: "Avoid outdoor activities during 6-10 AM and 6-9 PM when pollution peaks.",
      icon: "⏰",
    },
    {
      category: "Natural Solutions",
      title: "Air-Purifying Plants",
      description: "Spider plants, peace lilies, and snake plants can help improve indoor air quality.",
      icon: "🌱",
    },
    {
      category: "Health Monitoring",
      title: "Watch for Symptoms",
      description: "Monitor for cough, shortness of breath, chest pain, or eye irritation.",
      icon: "❤️",
    },
  ]

  const resources = [
    {
      title: "Understanding AQI Levels",
      description: "Learn what different AQI numbers mean for your health",
      type: "Guide",
      readTime: "5 min read",
    },
    {
      title: "DIY Air Quality Monitoring",
      description: "Build your own air quality sensor with simple materials",
      type: "Tutorial",
      readTime: "15 min read",
    },
    {
      title: "Pollution and Children's Health",
      description: "Special considerations for protecting kids from air pollution",
      type: "Article",
      readTime: "8 min read",
    },
  ]

  return (
    <Card className="glass-effect border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Lightbulb className="w-5 h-5 text-primary" />
          <span>Awareness Hub</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Quick Tips */}
        <div>
          <h4 className="font-medium mb-3 flex items-center space-x-2">
            <Leaf className="w-4 h-4 text-green-500" />
            <span>Daily Protection Tips</span>
          </h4>
          <div className="grid gap-3">
            {tips.map((tip, index) => (
              <div key={index} className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                <div className="flex items-start space-x-3">
                  <span className="text-lg">{tip.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h5 className="font-medium text-sm">{tip.title}</h5>
                      <Badge variant="outline" className="text-xs">
                        {tip.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{tip.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Educational Resources */}
        <div>
          <h4 className="font-medium mb-3 flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-blue-500" />
            <span>Educational Resources</span>
          </h4>
          <div className="space-y-3">
            {resources.map((resource, index) => (
              <div key={index} className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h5 className="font-medium">{resource.title}</h5>
                      <Badge variant="outline" className="text-xs">
                        {resource.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{resource.description}</p>
                    <p className="text-xs text-blue-500">{resource.readTime}</p>
                  </div>
                  <Button size="sm" variant="outline" className="glass-effect bg-transparent ml-3">
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Community Section */}
        <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
          <div className="flex items-center space-x-3 mb-3">
            <Users className="w-5 h-5 text-purple-500" />
            <h4 className="font-medium">Join the Community</h4>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Connect with other citizens working towards cleaner air in Delhi-NCR
          </p>
          <div className="flex gap-2">
            <Button size="sm" className="bg-purple-500 hover:bg-purple-600">
              Join WhatsApp Group
            </Button>
            <Button size="sm" variant="outline" className="glass-effect bg-transparent">
              Community Forum
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
