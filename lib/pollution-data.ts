// Utility functions for pollution data processing and analysis

export interface PollutionReading {
  pm25: number
  pm10: number
  no2: number
  co: number
  so2: number
  o3: number
  aqi_value: number
  location_name: string
  latitude: number
  longitude: number
  timestamp: string
  source: string
}

export interface TrendAnalysis {
  trend: "improving" | "worsening" | "stable"
  change_percentage: number
  message: string
}

// Calculate AQI from pollutant values
export function calculateAQI(pollutants: {
  pm25?: number
  pm10?: number
  no2?: number
  co?: number
  so2?: number
  o3?: number
}): number {
  const aqiValues: number[] = []

  // PM2.5 AQI calculation
  if (pollutants.pm25 !== undefined) {
    aqiValues.push(calculatePM25AQI(pollutants.pm25))
  }

  // PM10 AQI calculation
  if (pollutants.pm10 !== undefined) {
    aqiValues.push(calculatePM10AQI(pollutants.pm10))
  }

  // NO2 AQI calculation (simplified)
  if (pollutants.no2 !== undefined) {
    aqiValues.push(Math.min(500, (pollutants.no2 / 200) * 100))
  }

  // Return the maximum AQI value
  return Math.round(Math.max(...aqiValues, 0))
}

function calculatePM25AQI(pm25: number): number {
  if (pm25 <= 12) return (pm25 / 12) * 50
  if (pm25 <= 35.4) return ((pm25 - 12) / (35.4 - 12)) * (100 - 51) + 51
  if (pm25 <= 55.4) return ((pm25 - 35.4) / (55.4 - 35.4)) * (150 - 101) + 101
  if (pm25 <= 150.4) return ((pm25 - 55.4) / (150.4 - 55.4)) * (200 - 151) + 151
  if (pm25 <= 250.4) return ((pm25 - 150.4) / (250.4 - 150.4)) * (300 - 201) + 201
  return ((pm25 - 250.4) / (500.4 - 250.4)) * (500 - 301) + 301
}

function calculatePM10AQI(pm10: number): number {
  if (pm10 <= 54) return (pm10 / 54) * 50
  if (pm10 <= 154) return ((pm10 - 54) / (154 - 54)) * (100 - 51) + 51
  if (pm10 <= 254) return ((pm10 - 154) / (254 - 154)) * (150 - 101) + 101
  if (pm10 <= 354) return ((pm10 - 254) / (354 - 254)) * (200 - 151) + 151
  if (pm10 <= 424) return ((pm10 - 354) / (424 - 354)) * (300 - 201) + 201
  return ((pm10 - 424) / (604 - 424)) * (500 - 301) + 301
}

// Get AQI category and color
export function getAQICategory(aqi: number): {
  category: string
  color: string
  healthMessage: string
} {
  if (aqi <= 50) {
    return {
      category: "Good",
      color: "green",
      healthMessage: "Air quality is satisfactory, and air pollution poses little or no risk.",
    }
  } else if (aqi <= 100) {
    return {
      category: "Moderate",
      color: "yellow",
      healthMessage: "Air quality is acceptable. However, there may be a risk for some people.",
    }
  } else if (aqi <= 150) {
    return {
      category: "Unhealthy for Sensitive Groups",
      color: "orange",
      healthMessage: "Members of sensitive groups may experience health effects.",
    }
  } else if (aqi <= 200) {
    return {
      category: "Unhealthy",
      color: "red",
      healthMessage: "Some members of the general public may experience health effects.",
    }
  } else if (aqi <= 300) {
    return {
      category: "Very Unhealthy",
      color: "purple",
      healthMessage: "Health alert: The risk of health effects is increased for everyone.",
    }
  } else {
    return {
      category: "Hazardous",
      color: "maroon",
      healthMessage: "Health warning of emergency conditions: everyone is more likely to be affected.",
    }
  }
}

// Analyze pollution trends
export function analyzeTrend(currentReadings: PollutionReading[], historicalData: PollutionReading[]): TrendAnalysis {
  if (historicalData.length === 0) {
    return {
      trend: "stable",
      change_percentage: 0,
      message: "Insufficient historical data for trend analysis",
    }
  }

  // Calculate average AQI for current and historical data
  const currentAvg = currentReadings.reduce((sum, r) => sum + r.aqi_value, 0) / currentReadings.length
  const historicalAvg = historicalData.reduce((sum, r) => sum + r.aqi_value, 0) / historicalData.length

  const changePercentage = ((currentAvg - historicalAvg) / historicalAvg) * 100

  let trend: "improving" | "worsening" | "stable"
  let message: string

  if (changePercentage < -5) {
    trend = "improving"
    message = `Air quality improving - AQI decreased by ${Math.abs(changePercentage).toFixed(1)}%`
  } else if (changePercentage > 5) {
    trend = "worsening"
    message = `Pollution spike detected - AQI increased by ${changePercentage.toFixed(1)}%`
  } else {
    trend = "stable"
    message = "Air quality stable - No significant changes detected"
  }

  return {
    trend,
    change_percentage: changePercentage,
    message,
  }
}

// Clean and validate pollution data
export function cleanPollutionData(rawData: any): PollutionReading | null {
  try {
    // Validate required fields
    if (!rawData.location_name || rawData.latitude === undefined || rawData.longitude === undefined) {
      return null
    }

    // Clean and normalize pollutant values
    const pm25 = Number.parseFloat(rawData.pm25) || 0
    const pm10 = Number.parseFloat(rawData.pm10) || 0
    const no2 = Number.parseFloat(rawData.no2) || 0
    const co = Number.parseFloat(rawData.co) || 0
    const so2 = Number.parseFloat(rawData.so2) || 0
    const o3 = Number.parseFloat(rawData.o3) || 0

    // Calculate AQI if not provided
    const aqi_value = rawData.aqi_value || calculateAQI({ pm25, pm10, no2, co, so2, o3 })

    return {
      pm25,
      pm10,
      no2,
      co,
      so2,
      o3,
      aqi_value,
      location_name: rawData.location_name,
      latitude: Number.parseFloat(rawData.latitude),
      longitude: Number.parseFloat(rawData.longitude),
      timestamp: rawData.timestamp || new Date().toISOString(),
      source: rawData.source || "unknown",
    }
  } catch (error) {
    console.error("[v0] Error cleaning pollution data:", error)
    return null
  }
}

// Merge data from multiple sources
export function mergeMultiSourceData(sources: PollutionReading[][]): PollutionReading[] {
  const locationMap = new Map<string, PollutionReading[]>()

  // Group readings by location
  sources.flat().forEach((reading) => {
    const key = `${reading.latitude.toFixed(4)},${reading.longitude.toFixed(4)}`
    if (!locationMap.has(key)) {
      locationMap.set(key, [])
    }
    locationMap.get(key)!.push(reading)
  })

  // Average readings for each location
  const mergedData: PollutionReading[] = []

  locationMap.forEach((readings, key) => {
    const avgReading: PollutionReading = {
      pm25: readings.reduce((sum, r) => sum + r.pm25, 0) / readings.length,
      pm10: readings.reduce((sum, r) => sum + r.pm10, 0) / readings.length,
      no2: readings.reduce((sum, r) => sum + r.no2, 0) / readings.length,
      co: readings.reduce((sum, r) => sum + r.co, 0) / readings.length,
      so2: readings.reduce((sum, r) => sum + r.so2, 0) / readings.length,
      o3: readings.reduce((sum, r) => sum + r.o3, 0) / readings.length,
      aqi_value: Math.round(readings.reduce((sum, r) => sum + r.aqi_value, 0) / readings.length),
      location_name: readings[0].location_name,
      latitude: readings[0].latitude,
      longitude: readings[0].longitude,
      timestamp: new Date().toISOString(),
      source: "merged",
    }

    mergedData.push(avgReading)
  })

  return mergedData
}

// Generate real-time feedback messages
export function generateFeedbackMessage(
  currentAQI: number,
  trend: TrendAnalysis,
  location: string,
): {
  type: "success" | "warning" | "error" | "info"
  message: string
} {
  const { category } = getAQICategory(currentAQI)

  if (trend.trend === "improving") {
    return {
      type: "success",
      message: `✓ ${location}: ${trend.message}. Current AQI: ${currentAQI} (${category})`,
    }
  } else if (trend.trend === "worsening") {
    if (currentAQI > 200) {
      return {
        type: "error",
        message: `⚠ ALERT ${location}: ${trend.message}. Current AQI: ${currentAQI} (${category}). Take immediate action!`,
      }
    } else {
      return {
        type: "warning",
        message: `⚠ ${location}: ${trend.message}. Current AQI: ${currentAQI} (${category})`,
      }
    }
  } else {
    return {
      type: "info",
      message: `ℹ ${location}: ${trend.message}. Current AQI: ${currentAQI} (${category})`,
    }
  }
}

// Real API integration functions
export interface RealAPIConfig {
  openWeatherMapKey?: string
  iqAirKey?: string
  waqi?: boolean // World Air Quality Index (free, no key needed)
}

// Simple in-memory API response cache to throttle external calls and reduce 429s
const apiCache = new Map<string, { expires: number; value: any }>()
function cacheGet<T>(key: string): T | undefined {
  const entry = apiCache.get(key)
  if (!entry) return undefined
  if (Date.now() > entry.expires) {
    apiCache.delete(key)
    return undefined
  }
  return entry.value as T
}
function cacheSet<T>(key: string, value: T, ttlMs: number) {
  apiCache.set(key, { expires: Date.now() + ttlMs, value })
}

// Fetch real pollution data from OpenWeatherMap Air Pollution API
export async function fetchOpenWeatherMapData(
  lat: number,
  lon: number,
  apiKey: string,
  ttlMs = 60_000,
): Promise<PollutionReading | null> {
  const cacheKey = `owm:${lat.toFixed(3)},${lon.toFixed(3)}`
  const cached = cacheGet<PollutionReading | null>(cacheKey)
  if (cached !== undefined) return cached

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`,
    )

    if (!response.ok) {
      console.warn("[v0] OpenWeatherMap API error:", response.status, response.statusText)
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    const raw = await response.text()
    if (!raw || !raw.trim()) {
      console.warn("[v0] OpenWeatherMap API returned empty body")
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    let data: any
    try {
      data = JSON.parse(raw)
    } catch {
      console.warn("[v0] OpenWeatherMap JSON parse failed. Snippet:", raw.slice(0, 200))
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    const first = data?.list?.[0]
    const components = first?.components
    const aqi = first?.main?.aqi

    if (!components || typeof aqi !== "number") {
      console.warn("[v0] OpenWeatherMap payload malformed")
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    const reading: PollutionReading = {
      pm25: components.pm2_5 || 0,
      pm10: components.pm10 || 0,
      no2: components.no2 || 0,
      co: components.co || 0,
      so2: components.so2 || 0,
      o3: components.o3 || 0,
      aqi_value: aqi * 50, // convert to US AQI-like scale
      location_name: `${lat.toFixed(2)}, ${lon.toFixed(2)}`,
      latitude: lat,
      longitude: lon,
      timestamp: new Date().toISOString(),
      source: "openweathermap",
    }

    cacheSet(cacheKey, reading, ttlMs)
    return reading
  } catch (error) {
    console.warn("[v0] Error fetching OpenWeatherMap data:", error)
    cacheSet(cacheKey, null, ttlMs)
    return null
  }
}

// Fetch real pollution data from WAQI (World Air Quality Index) - FREE API
export async function fetchWAQIData(
  lat: number,
  lon: number,
  token: string,
  ttlMs = 60_000,
): Promise<PollutionReading | null> {
  const cacheKey = `waqi:${lat.toFixed(3)},${lon.toFixed(3)}`
  const cached = cacheGet<PollutionReading | null>(cacheKey)
  if (cached !== undefined) return cached

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)

    const response = await fetch(`https://api.waqi.info/feed/geo:${lat};${lon}/?token=${token}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    })

    clearTimeout(timeout)

    if (!response.ok) {
      const snippet = await response.text().catch(() => "")
      console.warn("[v0] WAQI API error:", response.status, response.statusText, snippet?.slice(0, 200))
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    const rawText = await response.text()
    if (!rawText || rawText.trim().length === 0) {
      console.warn("[v0] WAQI API returned empty body")
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    let data: any
    try {
      data = JSON.parse(rawText)
    } catch {
      console.warn("[v0] WAQI JSON parse failed. Body snippet:", rawText.slice(0, 200))
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    if (!data || data.status !== "ok" || !data.data) {
      console.warn("[v0] WAQI API returned non-ok or malformed payload")
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    const iaqi = data.data.iaqi || {}
    const ts = data.data?.time?.iso ? new Date(data.data.time.iso).toISOString() : new Date().toISOString()
    const name = data.data?.city?.name || `${lat.toFixed(2)}, ${lon.toFixed(2)}`

    const reading: PollutionReading = {
      pm25: iaqi.pm25?.v ?? 0,
      pm10: iaqi.pm10?.v ?? 0,
      no2: iaqi.no2?.v ?? 0,
      co: iaqi.co?.v ?? 0,
      so2: iaqi.so2?.v ?? 0,
      o3: iaqi.o3?.v ?? 0,
      aqi_value: Number.isFinite(data.data.aqi) ? data.data.aqi : 0,
      location_name: name,
      latitude: lat,
      longitude: lon,
      timestamp: ts,
      source: "waqi",
    }

    cacheSet(cacheKey, reading, ttlMs)
    return reading
  } catch (error) {
    console.warn("[v0] Error fetching WAQI data:", error)
    cacheSet(cacheKey, null, ttlMs)
    return null
  }
}

// Fetch real pollution data from IQAir API
export async function fetchIQAirData(
  lat: number,
  lon: number,
  apiKey: string,
  ttlMs = 60_000,
): Promise<PollutionReading | null> {
  const cacheKey = `iqair:${lat.toFixed(3)},${lon.toFixed(3)}`
  const cached = cacheGet<PollutionReading | null>(cacheKey)
  if (cached !== undefined) return cached

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)

    const response = await fetch(`https://api.airvisual.com/v2/nearest_city?lat=${lat}&lon=${lon}&key=${apiKey}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    })

    clearTimeout(timeout)

    if (!response.ok) {
      const body = await response.text().catch(() => "")
      console.warn("[v0] IQAir API error:", response.status, response.statusText, body?.slice(0, 200))
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    const rawText = await response.text()
    if (!rawText || rawText.trim().length === 0) {
      console.warn("[v0] IQAir API returned empty body")
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    let data: any
    try {
      data = JSON.parse(rawText)
    } catch {
      console.warn("[v0] IQAir JSON parse failed. Body snippet:", rawText.slice(0, 200))
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    if (!data || data.status !== "success" || !data.data?.current?.pollution) {
      console.warn("[v0] IQAir API returned non-success or malformed payload")
      cacheSet(cacheKey, null, ttlMs)
      return null
    }

    const pollution = data.data.current.pollution
    const reading: PollutionReading = {
      pm25: pollution.p2 || 0,
      pm10: pollution.p1 || 0,
      no2: 0,
      co: 0,
      so2: 0,
      o3: 0,
      aqi_value: pollution.aqius || 0,
      location_name: `${data.data.city}, ${data.data.state}`,
      latitude: lat,
      longitude: lon,
      timestamp: pollution.ts,
      source: "iqair",
    }

    cacheSet(cacheKey, reading, ttlMs)
    return reading
  } catch (error) {
    console.warn("[v0] Error fetching IQAir data:", error)
    cacheSet(cacheKey, null, ttlMs)
    return null
  }
}
