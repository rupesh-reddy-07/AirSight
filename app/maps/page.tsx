"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MapPin,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Wind,
  Thermometer,
  Droplets,
  Eye,
  ArrowLeft,
  Layers,
  Filter,
  Download,
  Share2,
} from "lucide-react"
import Link from "next/link"

export default function MapsPage() {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)
  const [mapLayer, setMapLayer] = useState("aqi")

  const hotspots = [
    {
      id: 1,
      name: "Anand Vihar",
      lat: 28.6469,
      lng: 77.3162,
      aqi: 387,
      status: "hazardous",
      trend: "up",
      pm25: 287,
      pm10: 412,
      no2: 89,
      so2: 34,
      co: 2.8,
      temp: 18,
      humidity: 72,
      windSpeed: 4,
      visibility: 1.2,
      mainSource: "Vehicular Emissions",
      population: 250000,
    },
    {
      id: 2,
      name: "Gurgaon Sector 51",
      lat: 28.4354,
      lng: 77.0687,
      aqi: 312,
      status: "hazardous",
      trend: "stable",
      pm25: 234,
      pm10: 356,
      no2: 76,
      so2: 28,
      co: 2.3,
      temp: 19,
      humidity: 68,
      windSpeed: 6,
      visibility: 2.1,
      mainSource: "Construction Dust",
      population: 180000,
    },
    {
      id: 3,
      name: "Okhla Industrial Area",
      lat: 28.5355,
      lng: 77.2756,
      aqi: 298,
      status: "very-unhealthy",
      trend: "up",
      pm25: 221,
      pm10: 334,
      no2: 94,
      so2: 42,
      co: 3.1,
      temp: 20,
      humidity: 65,
      windSpeed: 5,
      visibility: 1.8,
      mainSource: "Industrial Emissions",
      population: 120000,
    },
    {
      id: 4,
      name: "Faridabad",
      lat: 28.4089,
      lng: 77.3178,
      aqi: 289,
      status: "very-unhealthy",
      trend: "down",
      pm25: 215,
      pm10: 321,
      no2: 71,
      so2: 31,
      co: 2.5,
      temp: 18,
      humidity: 70,
      windSpeed: 7,
      visibility: 2.4,
      mainSource: "Vehicular Emissions",
      population: 200000,
    },
    {
      id: 5,
      name: "Rohini",
      lat: 28.7496,
      lng: 77.0669,
      aqi: 276,
      status: "very-unhealthy",
      trend: "down",
      pm25: 205,
      pm10: 298,
      no2: 68,
      so2: 26,
      co: 2.2,
      temp: 17,
      humidity: 74,
      windSpeed: 8,
      visibility: 2.8,
      mainSource: "Vehicular Emissions",
      population: 300000,
    },
    {
      id: 6,
      name: "Noida Sector 62",
      lat: 28.6271,
      lng: 77.3641,
      aqi: 254,
      status: "very-unhealthy",
      trend: "stable",
      pm25: 189,
      pm10: 276,
      no2: 64,
      so2: 24,
      co: 2.0,
      temp: 19,
      humidity: 66,
      windSpeed: 9,
      visibility: 3.2,
      mainSource: "Construction Dust",
      population: 150000,
    },
    {
      id: 7,
      name: "Dwarka",
      lat: 28.5921,
      lng: 77.046,
      aqi: 243,
      status: "very-unhealthy",
      trend: "down",
      pm25: 181,
      pm10: 264,
      no2: 59,
      so2: 22,
      co: 1.9,
      temp: 18,
      humidity: 69,
      windSpeed: 10,
      visibility: 3.6,
      mainSource: "Vehicular Emissions",
      population: 220000,
    },
    {
      id: 8,
      name: "Connaught Place",
      lat: 28.6315,
      lng: 77.2167,
      aqi: 232,
      status: "very-unhealthy",
      trend: "stable",
      pm25: 173,
      pm10: 251,
      no2: 56,
      so2: 20,
      co: 1.8,
      temp: 20,
      humidity: 63,
      windSpeed: 11,
      visibility: 4.1,
      mainSource: "Vehicular Emissions",
      population: 100000,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "hazardous":
        return "bg-red-500"
      case "very-unhealthy":
        return "bg-orange-500"
      case "unhealthy":
        return "bg-yellow-500"
      case "moderate":
        return "bg-blue-500"
      default:
        return "bg-green-500"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "hazardous":
        return "Hazardous"
      case "very-unhealthy":
        return "Very Unhealthy"
      case "unhealthy":
        return "Unhealthy"
      case "moderate":
        return "Moderate"
      default:
        return "Good"
    }
  }

  const selectedHotspot = selectedLocation ? hotspots.find((h) => h.id.toString() === selectedLocation) : null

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
                <MapPin className="w-6 h-6 text-primary" />
                <h1 className="text-2xl font-bold gradient-text">Interactive Hotspot Maps</h1>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="glass-effect border-primary/20">Live Data</Badge>
              <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm" className="glass-effect bg-transparent">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map Controls */}
            <Card className="glass-effect border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Layers className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Map Layer:</span>
                    </div>
                    <Select value={mapLayer} onValueChange={setMapLayer}>
                      <SelectTrigger className="w-40 glass-effect bg-transparent">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aqi">AQI Heatmap</SelectItem>
                        <SelectItem value="pm25">PM2.5 Levels</SelectItem>
                        <SelectItem value="sources">Pollution Sources</SelectItem>
                        <SelectItem value="wind">Wind Patterns</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Filter className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Last updated: 2 min ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map Visualization */}
            <Card className="glass-effect border-primary/20">
              <CardContent className="p-0">
                <div className="relative w-full h-[600px] bg-gradient-to-br from-background to-muted/20 rounded-lg overflow-hidden">
                  {/* Simulated Map Background */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
                  </div>

                  {/* Hotspot Markers */}
                  {hotspots.map((hotspot) => {
                    const size = Math.max(40, (hotspot.aqi / 400) * 80)
                    const top = ((hotspot.lat - 28.4) / 0.4) * 100
                    const left = ((hotspot.lng - 77.0) / 0.4) * 100

                    return (
                      <div
                        key={hotspot.id}
                        className="absolute cursor-pointer transition-all hover:scale-110"
                        style={{
                          top: `${top}%`,
                          left: `${left}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                        onClick={() => setSelectedLocation(hotspot.id.toString())}
                      >
                        {/* Pulsing Circle */}
                        <div
                          className={`absolute inset-0 ${getStatusColor(hotspot.status)} rounded-full opacity-30 animate-ping`}
                          style={{ width: size, height: size }}
                        />
                        {/* Main Circle */}
                        <div
                          className={`relative ${getStatusColor(hotspot.status)} rounded-full flex items-center justify-center shadow-lg`}
                          style={{ width: size, height: size }}
                        >
                          <div className="text-center">
                            <div className="text-white font-bold text-sm">{hotspot.aqi}</div>
                            <div className="text-white text-xs opacity-90">{hotspot.name.split(" ")[0]}</div>
                          </div>
                        </div>
                        {/* Trend Indicator */}
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-background rounded-full flex items-center justify-center border-2 border-border">
                          {hotspot.trend === "up" ? (
                            <TrendingUp className="w-3 h-3 text-red-400" />
                          ) : hotspot.trend === "down" ? (
                            <TrendingDown className="w-3 h-3 text-green-400" />
                          ) : (
                            <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                          )}
                        </div>
                      </div>
                    )
                  })}

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 glass-effect p-4 rounded-lg">
                    <div className="text-sm font-semibold mb-2">AQI Levels</div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-green-500 rounded" />
                        <span className="text-xs">0-50 Good</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-blue-500 rounded" />
                        <span className="text-xs">51-100 Moderate</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-yellow-500 rounded" />
                        <span className="text-xs">101-200 Unhealthy</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-orange-500 rounded" />
                        <span className="text-xs">201-300 Very Unhealthy</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-red-500 rounded" />
                        <span className="text-xs">300+ Hazardous</span>
                      </div>
                    </div>
                  </div>

                  {/* Map Info */}
                  <div className="absolute top-4 right-4 glass-effect p-4 rounded-lg">
                    <div className="text-sm font-semibold mb-2">Delhi-NCR Region</div>
                    <div className="text-xs text-muted-foreground">
                      <div>8 Critical Hotspots</div>
                      <div>Avg AQI: 286</div>
                      <div>Coverage: 100+ stations</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hotspot List */}
            <Card className="glass-effect border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  <span>Critical Hotspots</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {hotspots.slice(0, 5).map((hotspot) => (
                    <div
                      key={hotspot.id}
                      className={`p-4 glass-effect rounded-lg cursor-pointer transition-all hover:border-primary/40 ${
                        selectedLocation === hotspot.id.toString() ? "border-primary/60" : ""
                      }`}
                      onClick={() => setSelectedLocation(hotspot.id.toString())}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 ${getStatusColor(hotspot.status)} rounded-full animate-pulse`} />
                          <div>
                            <div className="font-semibold">{hotspot.name}</div>
                            <div className="text-sm text-muted-foreground">{hotspot.mainSource}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div
                              className={`text-2xl font-bold ${getStatusColor(hotspot.status).replace("bg-", "text-")}`}
                            >
                              {hotspot.aqi}
                            </div>
                            <div className="text-xs text-muted-foreground">{getStatusText(hotspot.status)}</div>
                          </div>
                          {hotspot.trend === "up" ? (
                            <TrendingUp className="w-5 h-5 text-red-400" />
                          ) : hotspot.trend === "down" ? (
                            <TrendingDown className="w-5 h-5 text-green-400" />
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Details Panel */}
          <div className="space-y-6">
            {selectedHotspot ? (
              <>
                {/* Location Details */}
                <Card className="glass-effect border-primary/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{selectedHotspot.name}</CardTitle>
                      <Badge className={`${getStatusColor(selectedHotspot.status)} text-white`}>
                        {getStatusText(selectedHotspot.status)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center py-4">
                      <div
                        className={`text-5xl font-bold ${getStatusColor(selectedHotspot.status).replace("bg-", "text-")}`}
                      >
                        {selectedHotspot.aqi}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">Current AQI</div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 glass-effect rounded-lg">
                        <span className="text-sm text-muted-foreground">PM2.5</span>
                        <span className="font-semibold">{selectedHotspot.pm25} µg/m³</span>
                      </div>
                      <div className="flex justify-between items-center p-3 glass-effect rounded-lg">
                        <span className="text-sm text-muted-foreground">PM10</span>
                        <span className="font-semibold">{selectedHotspot.pm10} µg/m³</span>
                      </div>
                      <div className="flex justify-between items-center p-3 glass-effect rounded-lg">
                        <span className="text-sm text-muted-foreground">NO₂</span>
                        <span className="font-semibold">{selectedHotspot.no2} µg/m³</span>
                      </div>
                      <div className="flex justify-between items-center p-3 glass-effect rounded-lg">
                        <span className="text-sm text-muted-foreground">SO₂</span>
                        <span className="font-semibold">{selectedHotspot.so2} µg/m³</span>
                      </div>
                      <div className="flex justify-between items-center p-3 glass-effect rounded-lg">
                        <span className="text-sm text-muted-foreground">CO</span>
                        <span className="font-semibold">{selectedHotspot.co} mg/m³</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Weather Conditions */}
                <Card className="glass-effect border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-lg">Weather Conditions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Thermometer className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Temperature</span>
                      </div>
                      <span className="font-semibold">{selectedHotspot.temp}°C</span>
                    </div>
                    <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Droplets className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Humidity</span>
                      </div>
                      <span className="font-semibold">{selectedHotspot.humidity}%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Wind className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Wind Speed</span>
                      </div>
                      <span className="font-semibold">{selectedHotspot.windSpeed} km/h</span>
                    </div>
                    <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Visibility</span>
                      </div>
                      <span className="font-semibold">{selectedHotspot.visibility} km</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Additional Info */}
                <Card className="glass-effect border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-lg">Location Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Main Pollution Source</div>
                      <div className="font-semibold">{selectedHotspot.mainSource}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Population Affected</div>
                      <div className="font-semibold">{selectedHotspot.population.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Coordinates</div>
                      <div className="font-mono text-sm">
                        {selectedHotspot.lat.toFixed(4)}, {selectedHotspot.lng.toFixed(4)}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <div className="space-y-3">
                  <Button className="w-full gradient-bg">View Detailed Report</Button>
                  <Button variant="outline" className="w-full glass-effect bg-transparent">
                    Set Alert for This Location
                  </Button>
                </div>
              </>
            ) : (
              <Card className="glass-effect border-primary/20">
                <CardContent className="p-12 text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Select a Location</h3>
                  <p className="text-sm text-muted-foreground">
                    Click on any hotspot marker on the map to view detailed information
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mt-8">
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Critical Hotspots</div>
              <div className="text-3xl font-bold text-red-400">8</div>
              <div className="text-xs text-muted-foreground mt-1">AQI &gt; 300</div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Average AQI</div>
              <div className="text-3xl font-bold gradient-text">286</div>
              <div className="text-xs text-muted-foreground mt-1">Across Delhi-NCR</div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Population Affected</div>
              <div className="text-3xl font-bold text-orange-400">1.5M</div>
              <div className="text-xs text-muted-foreground mt-1">In critical zones</div>
            </CardContent>
          </Card>
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Monitoring Stations</div>
              <div className="text-3xl font-bold text-green-400">104</div>
              <div className="text-xs text-muted-foreground mt-1">Active sensors</div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
