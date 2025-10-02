"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageCircle, Send, Bot, User, Lightbulb, AlertTriangle, Globe, Sparkles } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  suggestions?: string[]
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm AirSight AI, your intelligent assistant for air quality and pollution management. I can help you with:\n\n• Understanding AQI levels and health impacts\n• Getting personalized safety recommendations\n• Explaining pollution sources and trends\n• Providing policy insights and suggestions\n• Answering questions about air quality data\n\nHow can I assist you today?",
      timestamp: new Date(),
      suggestions: [
        "What's the current AQI in my area?",
        "How can I protect myself from pollution?",
        "What are the main pollution sources?",
        "Suggest policies to reduce air pollution",
      ],
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const quickQuestions = [
    "What's the current air quality?",
    "How to protect from pollution?",
    "Best time for outdoor activities?",
    "Indoor air purification tips",
    "Health effects of poor AQI",
    "Policy recommendations",
  ]

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(input)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse.content,
        timestamp: new Date(),
        suggestions: aiResponse.suggestions,
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  const generateAIResponse = (query: string): { content: string; suggestions?: string[] } => {
    const lowerQuery = query.toLowerCase()

    if (lowerQuery.includes("aqi") || lowerQuery.includes("air quality")) {
      return {
        content: `Based on current data, the AQI in Delhi-NCR is 287 (Very Unhealthy). This means:

🔴 **Health Impact**: Everyone may experience health effects; sensitive groups may experience more serious effects.

**Immediate Recommendations**:
• Stay indoors as much as possible
• Use N95 masks when going outside
• Run air purifiers indoors
• Avoid outdoor exercise
• Keep windows closed

**Current Hotspots**: Anand Vihar (387), Gurgaon (312), Faridabad (289)

The forecast shows improvement expected by weekend due to incoming weather changes.`,
        suggestions: ["What causes high AQI levels?", "Best air purifiers for home?", "When will air quality improve?"],
      }
    }

    if (lowerQuery.includes("protect") || lowerQuery.includes("safety")) {
      return {
        content: `Here are personalized protection strategies based on current AQI levels:

**Immediate Actions**:
• **Masks**: Use N95 or P100 masks outdoors
• **Indoor Air**: Run air purifiers, keep windows sealed
• **Timing**: Avoid 6-10 AM and 6-9 PM (peak pollution hours)
• **Exercise**: Move workouts indoors

**Health Monitoring**:
• Watch for symptoms: cough, shortness of breath, chest pain
• Stay hydrated and avoid strenuous activities
• Consider air quality apps for real-time updates

**Long-term Protection**:
• Install HEPA filters in your home
• Create a "clean room" with minimal outdoor air exchange
• Use indoor plants (spider plants, peace lilies) for natural air purification`,
        suggestions: [
          "Best indoor plants for air quality?",
          "How to create a clean room?",
          "Symptoms of air pollution exposure?",
        ],
      }
    }

    if (lowerQuery.includes("policy") || lowerQuery.includes("government")) {
      return {
        content: `Based on AI analysis of current pollution patterns, here are key policy recommendations:

**Immediate Measures** (High Impact):
• **Odd-Even Vehicle Policy**: 23% AQI reduction expected
• **Construction Dust Control**: Mandatory water spraying at all sites
• **Industrial Emission Monitoring**: Real-time tracking with automated alerts

**Medium-term Strategies**:
• **Public Transport Incentives**: Reduce private vehicle usage
• **Green Belt Expansion**: Strategic tree plantation in pollution corridors
• **Waste Management**: Prevent open burning incidents

**Long-term Solutions**:
• **Electric Vehicle Infrastructure**: Charging stations and subsidies
• **Renewable Energy Transition**: Reduce coal-based power generation
• **Smart Traffic Management**: AI-optimized signal timing

These recommendations are based on successful implementations in similar cities and current pollution source analysis.`,
        suggestions: [
          "How effective are vehicle restrictions?",
          "Best practices from other cities?",
          "Cost-benefit analysis of policies?",
        ],
      }
    }

    if (lowerQuery.includes("source") || lowerQuery.includes("cause")) {
      return {
        content: `Current pollution sources in Delhi-NCR (AI-analyzed breakdown):

**Primary Contributors**:
• **Vehicular Emissions (42%)**: Cars, buses, trucks - highest during rush hours
• **Industrial Pollution (28%)**: Manufacturing units, power plants
• **Construction Dust (18%)**: Building sites, road construction
• **Stubble Burning (12%)**: Agricultural waste (seasonal spike)

**Temporal Patterns**:
• **Morning Peak**: 6-10 AM (traffic + temperature inversion)
• **Evening Peak**: 6-9 PM (traffic + reduced wind speed)
• **Seasonal Variation**: October-February worst due to weather patterns

**Geographic Hotspots**:
• **Anand Vihar**: Major traffic junction + industrial area
• **Dwarka**: Construction activities + vehicle emissions
• **Gurgaon**: Rapid urbanization + inadequate infrastructure

Real-time monitoring shows vehicular emissions are the most controllable factor for immediate improvement.`,
        suggestions: [
          "How to reduce vehicular emissions?",
          "Industrial pollution control measures?",
          "Construction dust prevention?",
        ],
      }
    }

    // Default response
    return {
      content: `I understand you're asking about "${query}". As AirSight AI, I can provide detailed information about:

• **Air Quality Data**: Real-time AQI, forecasts, and trends
• **Health Guidance**: Personalized recommendations based on current conditions
• **Pollution Sources**: Detailed analysis of contributing factors
• **Policy Insights**: Evidence-based recommendations for improvement
• **Safety Measures**: Immediate and long-term protection strategies

Could you please be more specific about what aspect you'd like to explore? I'm here to help with any air quality or pollution-related questions.`,
      suggestions: [
        "Show current AQI levels",
        "Health protection tips",
        "Pollution source analysis",
        "Policy recommendations",
      ],
    }
  }

  const handleQuickQuestion = (question: string) => {
    setInput(question)
  }

  const handleSuggestion = (suggestion: string) => {
    setInput(suggestion)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 glass-effect">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold gradient-text">AirSight</span>
              </div>
              <Badge variant="outline" className="glass-effect border-primary/20">
                <Bot className="w-3 h-3 mr-1" />
                AI Assistant
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="gradient-bg">
                <Sparkles className="w-3 h-3 mr-1" />
                Powered by AI
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Quick Questions Sidebar */}
          <div className="lg:col-span-1">
            <Card className="glass-effect border-primary/20 sticky top-6">
              <CardHeader>
                <CardTitle className="text-sm flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-primary" />
                  <span>Quick Questions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full text-left justify-start glass-effect bg-transparent text-xs"
                    onClick={() => handleQuickQuestion(question)}
                  >
                    {question}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <Card className="glass-effect border-primary/20 h-[calc(100vh-200px)] flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  <span>Chat with AirSight AI</span>
                </CardTitle>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 flex flex-col">
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div key={message.id} className="space-y-2">
                        <div
                          className={`flex items-start space-x-3 ${
                            message.role === "user" ? "flex-row-reverse space-x-reverse" : ""
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              message.role === "user"
                                ? "bg-blue-500/20"
                                : "bg-gradient-to-r from-purple-500/20 to-blue-500/20"
                            }`}
                          >
                            {message.role === "user" ? (
                              <User className="w-4 h-4 text-blue-500" />
                            ) : (
                              <Bot className="w-4 h-4 text-primary" />
                            )}
                          </div>
                          <div
                            className={`flex-1 p-4 rounded-lg ${
                              message.role === "user"
                                ? "bg-blue-500/10 border border-blue-500/20"
                                : "glass-effect border-primary/20"
                            }`}
                          >
                            <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                            <div className="text-xs text-muted-foreground mt-2">
                              {message.timestamp.toLocaleTimeString()}
                            </div>
                          </div>
                        </div>

                        {/* Suggestions */}
                        {message.role === "assistant" && message.suggestions && (
                          <div className="ml-11 flex flex-wrap gap-2">
                            {message.suggestions.map((suggestion, index) => (
                              <Button
                                key={index}
                                variant="outline"
                                size="sm"
                                className="text-xs glass-effect bg-transparent"
                                onClick={() => handleSuggestion(suggestion)}
                              >
                                {suggestion}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Loading indicator */}
                    {isLoading && (
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20">
                          <Bot className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1 p-4 rounded-lg glass-effect border-primary/20">
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                              <div
                                className="w-2 h-2 bg-primary rounded-full animate-bounce"
                                style={{ animationDelay: "0.1s" }}
                              ></div>
                              <div
                                className="w-2 h-2 bg-primary rounded-full animate-bounce"
                                style={{ animationDelay: "0.2s" }}
                              ></div>
                            </div>
                            <span className="text-sm text-muted-foreground">AirSight AI is thinking...</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="mt-4 pt-4 border-t border-border/50">
                  <div className="flex space-x-2">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask about air quality, health tips, policies, or anything pollution-related..."
                      className="flex-1 glass-effect bg-transparent"
                      onKeyPress={(e) => e.key === "Enter" && handleSend()}
                      disabled={isLoading}
                    />
                    <Button onClick={handleSend} disabled={isLoading || !input.trim()} className="gradient-bg">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2 mt-2 text-xs text-muted-foreground">
                    <AlertTriangle className="w-3 h-3" />
                    <span>AI responses are based on current data and may not reflect real-time changes</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
