import type { NextRequest } from "next/server"
import { createClient } from "@/lib/supabase/server"
import {
  analyzeTrend,
  generateFeedbackMessage,
  type PollutionReading,
  fetchWAQIData,
  fetchOpenWeatherMapData,
  fetchIQAirData,
  mergeMultiSourceData,
} from "@/lib/pollution-data"

// Server-Sent Events endpoint for real-time updates
export async function GET(request: NextRequest) {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      const supabase = await createClient()

      // Delhi-NCR monitoring locations (duplicated locally for fallback use)
      const FALLBACK_MONITORING_LOCATIONS = [
        { name: "Connaught Place", lat: 28.6315, lon: 77.2167 },
        { name: "Anand Vihar", lat: 28.6469, lon: 77.3158 },
        { name: "RK Puram", lat: 28.5629, lon: 77.1824 },
        { name: "Dwarka", lat: 28.5921, lon: 77.046 },
        { name: "Rohini", lat: 28.7233, lon: 77.0679 },
        { name: "Noida Sector 62", lat: 28.6271, lon: 77.357 },
        { name: "Gurgaon Sector 51", lat: 28.427, lon: 77.0688 },
        { name: "Faridabad", lat: 28.4089, lon: 77.3178 },
        { name: "Ghaziabad", lat: 28.6692, lon: 77.4538 },
        { name: "Greater Noida", lat: 28.4744, lon: 77.504 },
      ]

      let previousReadings: PollutionReading[] = []

      const fetchExternalReadings = async (): Promise<PollutionReading[]> => {
        const waqiToken = process.env.WAQI_API_TOKEN
        const openWeatherKey = process.env.OPENWEATHERMAP_API_KEY
        const iqAirKey = process.env.IQAIR_API_KEY

        const allReadings: PollutionReading[] = []

        for (const loc of FALLBACK_MONITORING_LOCATIONS) {
          const candidates: PollutionReading[] = []
          if (waqiToken) {
            const waqi = await fetchWAQIData(loc.lat, loc.lon, waqiToken)
            if (waqi) {
              waqi.location_name = loc.name
              candidates.push(waqi)
            }
          }
          if (openWeatherKey) {
            const owm = await fetchOpenWeatherMapData(loc.lat, loc.lon, openWeatherKey)
            if (owm) {
              owm.location_name = loc.name
              candidates.push(owm)
            }
          }
          if (iqAirKey) {
            const iq = await fetchIQAirData(loc.lat, loc.lon, iqAirKey)
            if (iq) {
              iq.location_name = loc.name
              candidates.push(iq)
            }
          }
          if (candidates.length > 0) {
            const merged = mergeMultiSourceData([candidates])
            allReadings.push(...merged)
          }
        }

        return allReadings
      }

      // Function to send data to client
      const sendUpdate = async () => {
        try {
          let currentReadings: PollutionReading[] = []

          const { data: latestData, error: latestError } = await supabase
            .from("aqi_data")
            .select("*")
            .eq("data_type", "current")
            .order("created_at", { ascending: false })
            .limit(10)

          if (!latestError && latestData && latestData.length > 0) {
            currentReadings = latestData.map((d) => ({
              pm25: Number(d.pm25) || 0,
              pm10: Number(d.pm10) || 0,
              no2: Number(d.no2) || 0,
              co: Number(d.co) || 0,
              so2: Number(d.so2) || 0,
              o3: Number(d.o3) || 0,
              aqi_value: Number(d.aqi_value) || 0,
              location_name: d.location_name,
              latitude: Number(d.latitude),
              longitude: Number(d.longitude),
              timestamp: d.created_at,
              source: "database",
            }))
          } else {
            // DB unavailable due to RLS/unauthenticated or empty -> use external fallback
            currentReadings = await fetchExternalReadings()
          }

          let historicalReadings: PollutionReading[] = []
          try {
            const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
            const { data: historicalData, error: historicalError } = await supabase
              .from("aqi_data")
              .select("*")
              .eq("data_type", "current")
              .gte("created_at", oneHourAgo)
              .order("created_at", { ascending: false })

            if (!historicalError && historicalData) {
              historicalReadings = historicalData.map((d) => ({
                pm25: Number(d.pm25) || 0,
                pm10: Number(d.pm10) || 0,
                no2: Number(d.no2) || 0,
                co: Number(d.co) || 0,
                so2: Number(d.so2) || 0,
                o3: Number(d.o3) || 0,
                aqi_value: Number(d.aqi_value) || 0,
                location_name: d.location_name,
                latitude: Number(d.latitude),
                longitude: Number(d.longitude),
                timestamp: d.created_at,
                source: "database",
              }))
            } else {
              historicalReadings = previousReadings
            }
          } catch {
            historicalReadings = previousReadings
          }

          const trendAnalysis = analyzeTrend(currentReadings, historicalReadings)

          const feedbackMessages = currentReadings.map((reading) => {
            const locationHistorical = historicalReadings.filter((h) => h.location_name === reading.location_name)
            const locationTrend = analyzeTrend([reading], locationHistorical)
            return generateFeedbackMessage(reading.aqi_value, locationTrend, reading.location_name)
          })

          const update = {
            timestamp: new Date().toISOString(),
            data: currentReadings,
            trend: trendAnalysis,
            feedback: feedbackMessages,
          }

          previousReadings = currentReadings

          controller.enqueue(encoder.encode(`data: ${JSON.stringify(update)}\n\n`))
        } catch (error) {
          console.error("[v0] Error in stream update:", error)
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ timestamp: new Date().toISOString(), data: [] })}\n\n`),
          )
        }
      }

      // Send initial retry directive so the browser auto-reconnects with a stable interval
      controller.enqueue(encoder.encode(`retry: 5000\n\n`))

      // Send initial update
      await sendUpdate()

      // Send updates every 5 seconds
      const interval = setInterval(async () => {
        try {
          await sendUpdate()
        } catch (err) {
          console.error("[v0] Error during SSE interval update:", err)
        }
      }, 5000)

      // Cleanup on close
      request.signal.addEventListener("abort", () => {
        clearInterval(interval)
        controller.close()
      })
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
