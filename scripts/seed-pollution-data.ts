// Script to seed initial pollution data for demonstration
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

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

function generatePollutionData(location: { name: string; lat: number; lon: number }) {
  const baseAQI = 150 + Math.random() * 100
  const pm25 = 50 + Math.random() * 100
  const pm10 = 80 + Math.random() * 150
  const no2 = 40 + Math.random() * 80
  const co = 1 + Math.random() * 3
  const so2 = 10 + Math.random() * 30
  const o3 = 20 + Math.random() * 60

  return {
    pm25: Number.parseFloat(pm25.toFixed(2)),
    pm10: Number.parseFloat(pm10.toFixed(2)),
    no2: Number.parseFloat(no2.toFixed(2)),
    co: Number.parseFloat(co.toFixed(2)),
    so2: Number.parseFloat(so2.toFixed(2)),
    o3: Number.parseFloat(o3.toFixed(2)),
    aqi_value: Math.round(baseAQI),
    location_name: location.name,
    latitude: location.lat,
    longitude: location.lon,
    data_type: "current",
  }
}

async function seedData() {
  console.log("🌍 Starting pollution data seeding...")

  const data = MONITORING_LOCATIONS.map((location) => generatePollutionData(location))

  const { error } = await supabase.from("aqi_data").insert(data)

  if (error) {
    console.error("❌ Error seeding data:", error)
    throw error
  }

  console.log(`✅ Successfully seeded ${data.length} pollution readings`)
  console.log("📊 Data includes: PM2.5, PM10, NO2, CO, SO2, O3, and AQI values")
  console.log("📍 Locations covered: Delhi-NCR region (10 monitoring stations)")
}

// Execute seeding
await seedData()
