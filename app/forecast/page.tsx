import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  TrendingDown,
  Globe,
  MapPin,
  Calendar,
  CloudRain,
  Wind,
  Thermometer,
  Eye,
  ArrowLeft,
  Brain,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import { ForecastChart } from "@/components/dashboard/forecast-chart"

export default function ForecastPage() {
  const forecastData = [
    {
      day: "Today",
      date: "Dec 15",
      aqi: 287,
      trend: "stable",
      weather: "Cloudy",
      temp: "18°C",
      humidity: "65%",
      windSpeed: "8 km/h",
      visibility: "2.5 km",
      confidence: 95,
    },
    {
      day: "Tomorrow",
      date: "Dec 16",
      aqi: 312,
      trend: "up",
      weather: "Foggy",
      temp: "16°C",
      humidity: "78%",
      windSpeed: "5 km/h",
      visibility: "1.2 km",
      confidence: 92,
    },
    {
      day: "Wednesday",
      date: "Dec 17",
      aqi: 298,
      trend: "down",
      weather: "Clear",
      temp: "20°C",
      humidity: "55%",
      windSpeed: "12 km/h",
      visibility: "4.8 km",
      confidence: 88,
    },
    {
      day: "Thursday",
      date: "Dec 18",
      aqi: 276,
      trend: "down",
      weather: "Windy",
      temp: "22°C",
      humidity: "48%",
      windSpeed: "18 km/h",
      visibility: "6.2 km",
      confidence: 85,
    },
    {
      day: "Friday",
      date: "Dec 19",
      aqi: 289,
      trend: "up",
      weather: "Cloudy",
      temp: "19°C",
      humidity: "62%",
      windSpeed: "10 km/h",
      visibility: "3.1 km",
      confidence: 82,
    },
    {
      day: "Saturday",
      date: "Dec 20",
      aqi: 245,
      trend: "down",
      weather: "Rainy",
      temp: "17°C",
      humidity: "85%",
      windSpeed: "15 km/h",
      visibility: "5.5 km",
      confidence: 90,
    },
    {
      day: "Sunday",
      date: "Dec 21",
      aqi: 198,
      trend: "down",
      weather: "Clear",
      temp: "21°C",
      humidity: "45%",
      windSpeed: "14 km/h",
      visibility: "8.2 km",
      confidence: 87,
    },
  ]

  const getAQIStatus = (aqi: number) => {
    if (aqi > 300) return { status: "Hazardous", color: "text-red-500", bgColor: "bg-red-500/10" }
    if (aqi > 200) return { status: "Very Unhealthy", color: "text-orange-500", bgColor: "bg-orange-500/10" }
    if (aqi > 150) return { status: "Unhealthy", color: "text-yellow-500", bgColor: "bg-yellow-500/10" }
    if (aqi > 100) return { status: "Unhealthy for Sensitive", color: "text-yellow-600", bgColor: "bg-yellow-600/10" }
    if (aqi > 50) return { status: "Moderate", color: "text-blue-500", bgColor: "bg-blue-500/10" }
    return { status: "Good", color: "text-green-500", bgColor: "bg-green-500/10" }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 glass-effect">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold gradient-text">AirSight</span>
              </div>
              <Badge variant="outline" className="glass-effect border-primary/20">
                7-Day AQI Forecasting
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Select defaultValue="delhi-ncr">
                <SelectTrigger className="w-40 glass-effect bg-transparent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="delhi-ncr">Delhi-NCR</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="gurgaon">Gurgaon</SelectItem>
                  <SelectItem value="noida">Noida</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Current Status */}
        <div className="mb-8">
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    <span className="gradient-text">AI-Powered</span> AQI Forecasting
                  </h1>
                  <p className="text-muted-foreground">
                    Advanced machine learning models predict air quality with 85% accuracy
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-red-500">287</div>
                  <div className="text-sm text-red-500">Hazardous</div>
                  <div className="text-xs text-muted-foreground">Current AQI</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="forecast" className="space-y-6">
          <TabsList className="glass-effect bg-transparent border border-border/50">
            <TabsTrigger value="forecast">7-Day Forecast</TabsTrigger>
            <TabsTrigger value="detailed">Detailed Analysis</TabsTrigger>
            <TabsTrigger value="factors">Contributing Factors</TabsTrigger>
            <TabsTrigger value="alerts">Health Alerts</TabsTrigger>
          </TabsList>

          <TabsContent value="forecast" className="space-y-6">
            {/* Visual Chart */}
            <Card className="glass-effect border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span>7-Day AQI Trend</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ForecastChart detailed={true} />
              </CardContent>
            </Card>

            {/* Daily Forecast Cards */}
            <div className="grid gap-4">
              {forecastData.map((data, index) => {
                const aqiInfo = getAQIStatus(data.aqi)
                return (
                  <Card key={index} className="glass-effect border-primary/20">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <div className="font-semibold">{data.day}</div>
                            <div className="text-sm text-muted-foreground">{data.date}</div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className={`text-3xl font-bold ${aqiInfo.color}`}>{data.aqi}</div>
                            <div>
                              <div className={`text-sm font-medium ${aqiInfo.color}`}>{aqiInfo.status}</div>
                              <div className="text-xs text-muted-foreground">AI Confidence: {data.confidence}%</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-8">
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center space-x-1">
                              <Thermometer className="w-4 h-4 text-muted-foreground" />
                              <span>{data.temp}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <CloudRain className="w-4 h-4 text-muted-foreground" />
                              <span>{data.humidity}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Wind className="w-4 h-4 text-muted-foreground" />
                              <span>{data.windSpeed}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Eye className="w-4 h-4 text-muted-foreground" />
                              <span>{data.visibility}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{data.weather}</Badge>
                            {data.trend === "up" ? (
                              <TrendingUp className="w-5 h-5 text-red-500" />
                            ) : data.trend === "down" ? (
                              <TrendingDown className="w-5 h-5 text-green-500" />
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="detailed" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="glass-effect border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="w-5 h-5 text-primary" />
                    <span>AI Model Insights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 glass-effect rounded-lg">
                    <h4 className="font-semibold mb-2">Weather Pattern Analysis</h4>
                    <p className="text-sm text-muted-foreground">
                      Low wind speeds and temperature inversion expected Tuesday-Wednesday, leading to pollutant
                      accumulation. Weekend rainfall will provide significant relief.
                    </p>
                  </div>
                  <div className="p-4 glass-effect rounded-lg">
                    <h4 className="font-semibold mb-2">Seasonal Factors</h4>
                    <p className="text-sm text-muted-foreground">
                      Winter crop burning in neighboring states contributing 15-20% to current pollution levels.
                      Expected to decrease after December 20th.
                    </p>
                  </div>
                  <div className="p-4 glass-effect rounded-lg">
                    <h4 className="font-semibold mb-2">Traffic Patterns</h4>
                    <p className="text-sm text-muted-foreground">
                      Holiday season traffic reduction expected from December 23rd, potentially improving AQI by 10-15
                      points.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>Regional Variations</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 glass-effect rounded-lg">
                      <span className="font-medium">Central Delhi</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500 font-semibold">320</span>
                        <TrendingUp className="w-4 h-4 text-red-500" />
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-3 glass-effect rounded-lg">
                      <span className="font-medium">Gurgaon</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-orange-500 font-semibold">298</span>
                        <TrendingDown className="w-4 h-4 text-green-500" />
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-3 glass-effect rounded-lg">
                      <span className="font-medium">Noida</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-orange-500 font-semibold">276</span>
                        <TrendingDown className="w-4 h-4 text-green-500" />
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-3 glass-effect rounded-lg">
                      <span className="font-medium">Faridabad</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-yellow-500 font-semibold">254</span>
                        <TrendingDown className="w-4 h-4 text-green-500" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="factors" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="glass-effect border-primary/20">
                <CardHeader>
                  <CardTitle>Weather Conditions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Wind Speed</span>
                    <span className="text-red-500">Low (5-8 km/h)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Temperature</span>
                    <span className="text-yellow-500">Moderate (16-22°C)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Humidity</span>
                    <span className="text-orange-500">High (65-85%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Precipitation</span>
                    <span className="text-green-500">Expected Weekend</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-primary/20">
                <CardHeader>
                  <CardTitle>Pollution Sources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Vehicle Emissions</span>
                    <span className="text-red-500">42%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Industrial</span>
                    <span className="text-orange-500">28%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Construction</span>
                    <span className="text-yellow-500">18%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Crop Burning</span>
                    <span className="text-yellow-600">12%</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-primary/20">
                <CardHeader>
                  <CardTitle>Model Accuracy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>24-hour</span>
                    <span className="text-green-500">95%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>48-hour</span>
                    <span className="text-green-500">92%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>72-hour</span>
                    <span className="text-yellow-500">88%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>7-day</span>
                    <span className="text-yellow-500">82%</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <div className="space-y-4">
              <Card className="glass-effect border-red-500/20">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-red-500 mb-2">Severe Air Quality Alert</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        AQI expected to exceed 300 on Tuesday. Hazardous conditions for all groups.
                      </p>
                      <div className="space-y-2 text-sm">
                        <div>• Avoid outdoor activities, especially exercise</div>
                        <div>• Keep windows closed and use air purifiers</div>
                        <div>• Wear N95 masks when going outside</div>
                        <div>• Consider postponing non-essential travel</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-orange-500/20">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <AlertTriangle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-orange-500 mb-2">Sensitive Groups Advisory</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Children, elderly, and people with respiratory conditions should take extra precautions
                        Wednesday-Friday.
                      </p>
                      <div className="space-y-2 text-sm">
                        <div>• Limit outdoor exposure during peak hours (6-10 AM, 6-10 PM)</div>
                        <div>• Use prescribed medications as directed</div>
                        <div>• Stay hydrated and monitor symptoms</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-green-500/20">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Calendar className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-green-500 mb-2">Weekend Improvement Expected</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Rainfall and improved wind conditions will significantly improve air quality by Sunday.
                      </p>
                      <div className="space-y-2 text-sm">
                        <div>• AQI expected to drop to "Unhealthy" levels</div>
                        <div>• Good time for outdoor activities with precautions</div>
                        <div>• Air out homes and offices during cleaner periods</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
