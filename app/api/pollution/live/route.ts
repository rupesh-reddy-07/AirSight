import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import {
  mergeMultiSourceData,
  type PollutionReading,
  fetchWAQIData,
  fetchOpenWeatherMapData,
  fetchIQAirData,
} from "@/lib/pollution-data"

// Delhi-NCR monitoring locations
const MONITORING_LOCATIONS = [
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

type FetchResult = { readings: PollutionReading[]; sources: string[] } // result type

async function fetchRealPollutionData(): Promise<FetchResult> {
  const allReadings: PollutionReading[] = []
  const sourcesUsed = new Set<string>()

  // Get API keys from environment variables
  const waqiToken = process.env.WAQI_API_TOKEN
  const openWeatherKey = process.env.OPENWEATHERMAP_API_KEY
  const iqAirKey = process.env.IQAIR_API_KEY

  // Fetch data for each location from available APIs
  for (const location of MONITORING_LOCATIONS) {
    const readings: PollutionReading[] = []

    if (waqiToken) {
      const waqiData = await fetchWAQIData(location.lat, location.lon, waqiToken)
      if (waqiData) {
        waqiData.location_name = location.name
        readings.push(waqiData)
        sourcesUsed.add("waqi")
      }
    }

    if (openWeatherKey) {
      const owmData = await fetchOpenWeatherMapData(location.lat, location.lon, openWeatherKey)
      if (owmData) {
        owmData.location_name = location.name
        readings.push(owmData)
        sourcesUsed.add("openweathermap")
      }
    }

    if (iqAirKey) {
      const iqAirData = await fetchIQAirData(location.lat, location.lon, iqAirKey)
      if (iqAirData) {
        iqAirData.location_name = location.name
        readings.push(iqAirData)
        sourcesUsed.add("iqair")
      }
    }

    if (readings.length > 0) {
      const merged = mergeMultiSourceData([readings])
      allReadings.push(...merged)
    }
  }

  if (allReadings.length === 0) {
    console.warn(
      "[v0] No API keys configured. Please add WAQI_API_TOKEN, OPENWEATHERMAP_API_KEY, or IQAIR_API_KEY to environment variables.",
    )
  }

  return { readings: allReadings, sources: Array.from(sourcesUsed) } // return sources
}

// GET endpoint - Fetch current pollution data
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    const { readings: liveData, sources } = await fetchRealPollutionData()

    if (liveData.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            "No pollution data available. Please configure API keys: WAQI_API_TOKEN (recommended, free), OPENWEATHERMAP_API_KEY, or IQAIR_API_KEY",
          instructions: "Get free WAQI token at: https://aqicn.org/data-platform/token/",
        },
        { status: 503 },
      )
    }

    const { data: userData, error: userError } = await supabase.auth.getUser()
    const user = userData?.user
    if (user && !userError) {
      const { error: insertError } = await supabase.from("aqi_data").insert(
        liveData.map((reading) => ({
          pm25: reading.pm25,
          pm10: reading.pm10,
          no2: reading.no2,
          co: reading.co,
          so2: reading.so2,
          o3: reading.o3,
          aqi_value: reading.aqi_value,
          location_name: reading.location_name,
          latitude: reading.latitude,
          longitude: reading.longitude,
          data_type: "current",
          forecast_date: null,
        })),
      )

      if (insertError) {
        console.warn("[v0] Error inserting pollution data:", insertError?.message || insertError)
      }
    } else {
      console.warn("[v0] Skipping DB insert: unauthenticated (RLS in effect)")
    }

    return NextResponse.json({
      success: true,
      data: liveData,
      timestamp: new Date().toISOString(),
      sources,
    })
  } catch (error) {
    console.error("[v0] Error fetching pollution data:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch pollution data" }, { status: 500 })
  }
}
