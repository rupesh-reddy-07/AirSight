import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

// GET endpoint - Fetch historical pollution data
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    const location = searchParams.get("location")
    const hours = Number.parseInt(searchParams.get("hours") || "24")
    const limit = Number.parseInt(searchParams.get("limit") || "100")

    // Calculate time range
    const startTime = new Date(Date.now() - hours * 60 * 60 * 1000).toISOString()

    // Build query
    let query = supabase
      .from("aqi_data")
      .select("*")
      .eq("data_type", "current") // align with schema ('current' | 'forecast')
      .gte("created_at", startTime)
      .order("created_at", { ascending: false })
      .limit(limit)

    // Filter by location if provided
    if (location) {
      query = query.eq("location_name", location)
    }

    const { data, error } = await query

    if (error) {
      console.error("[v0] Error fetching historical data:", error)
      return NextResponse.json({ success: false, error: "Failed to fetch historical data" }, { status: 500 })
    }

    // Handle empty dataset safely
    if (!data || data.length === 0) {
      return NextResponse.json({
        success: true,
        data: [],
        statistics: {
          average_aqi: 0,
          max_aqi: 0,
          min_aqi: 0,
          data_points: 0,
          time_range_hours: hours,
          note: "No data points found for the requested range.",
        },
        timestamp: new Date().toISOString(),
      })
    }

    // Calculate statistics
    const avgAQI = data.reduce((sum, d) => sum + d.aqi_value, 0) / data.length
    const maxAQI = Math.max(...data.map((d) => d.aqi_value))
    const minAQI = Math.min(...data.map((d) => d.aqi_value))

    return NextResponse.json({
      success: true,
      data,
      statistics: {
        average_aqi: Math.round(avgAQI),
        max_aqi: maxAQI,
        min_aqi: minAQI,
        data_points: data.length,
        time_range_hours: hours,
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Error in history endpoint:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
