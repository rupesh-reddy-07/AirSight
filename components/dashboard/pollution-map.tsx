"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { MapPin, Zap } from "lucide-react"
import { getAQICategory } from "@/lib/pollution-data"

export function PollutionMap({ aqiData }: { aqiData?: any[] }) {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null)
  const [liveHotspots, setLiveHotspots] = useState<any[]>([])

  useEffect(() => {
    const fetchLiveData = async () => {
      if (aqiData && aqiData.length > 0) {
        // Use provided data
        const mapped = aqiData.slice(0, 5).map((d, i) => ({
          id: d.id?.toString() || i.toString(),
          name: d.location_name,
          aqi: d.aqi_value,
          x: [65, 25, 35, 75, 55][i] || 50,
          y: [45, 55, 75, 35, 85][i] || 50,
          severity: getAQICategory(d.aqi_value).category.toLowerCase().replace(" ", "-"),
        }))
        setLiveHotspots(mapped)
      } else {
        // Fetch fresh data
        try {
          const response = await fetch("/api/pollution/live")
          const result = await response.json()
          if (result.success) {
            const mapped = result.data.slice(0, 5).map((d: any, i: number) => ({
              id: i.toString(),
              name: d.location_name,
              aqi: d.aqi_value,
              x: [65, 25, 35, 75, 55][i] || 50,
              y: [45, 55, 75, 35, 85][i] || 50,
              severity: getAQICategory(d.aqi_value).category.toLowerCase().replace(" ", "-"),
            }))
            setLiveHotspots(mapped)
          }
        } catch (error) {
          console.error("[v0] Error fetching map data:", error)
        }
      }
    }

    fetchLiveData()
    const interval = setInterval(fetchLiveData, 60000) // Update every minute
    return () => clearInterval(interval)
  }, [aqiData])

  const getSeverityColor = (severity: string) => {
    if (severity.includes("hazardous")) return "bg-red-500"
    if (severity.includes("unhealthy")) return "bg-orange-500"
    if (severity.includes("moderate")) return "bg-yellow-500"
    return "bg-green-500"
  }

  const hotspots = liveHotspots.length > 0 ? liveHotspots : []

  return (
    <div className="relative">
      {/* Map Container */}
      <div className="relative w-full h-80 bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        {/* Delhi-NCR Outline */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          <path
            d="M20,30 L80,30 L85,40 L80,70 L70,85 L30,85 L20,70 L15,50 Z"
            fill="rgba(59, 130, 246, 0.1)"
            stroke="rgba(59, 130, 246, 0.3)"
            strokeWidth="1"
          />
        </svg>

        {/* Pollution Hotspots */}
        {hotspots.map((hotspot) => (
          <div
            key={hotspot.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
            onClick={() => setSelectedHotspot(hotspot.id)}
          >
            {/* Pulsing Ring */}
            <div
              className={`absolute inset-0 rounded-full animate-ping ${getSeverityColor(hotspot.severity)} opacity-75`}
              style={{ width: "24px", height: "24px", marginLeft: "-12px", marginTop: "-12px" }}
            />
            {/* Main Dot */}
            <div
              className={`relative w-3 h-3 rounded-full ${getSeverityColor(hotspot.severity)} border-2 border-white`}
            />
            {/* Tooltip */}
            {selectedHotspot === hotspot.id && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black/90 text-white text-xs rounded-lg whitespace-nowrap z-50">
                <div className="font-medium">{hotspot.name}</div>
                <div className="text-red-400">AQI: {hotspot.aqi}</div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-black/90" />
              </div>
            )}
          </div>
        ))}

        {/* Live Update Indicator */}
        <div className="absolute top-4 right-4 flex items-center space-x-2 px-3 py-1 bg-black/50 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-white text-xs">Live</span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full" />
          <span>Hazardous (300+)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full" />
          <span>Very Unhealthy (200-300)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
          <span>Unhealthy (150-200)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full" />
          <span>Good (0-50)</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-4 flex gap-2">
        <Button size="sm" variant="outline" className="glass-effect bg-transparent">
          <MapPin className="w-4 h-4 mr-2" />
          View Details
        </Button>
        <Button size="sm" variant="outline" className="glass-effect bg-transparent">
          <Zap className="w-4 h-4 mr-2" />
          Set Alert
        </Button>
      </div>
    </div>
  )
}
