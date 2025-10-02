import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { message } = await req.json()

    const { text } = await generateText({
      model: "openai/gpt-5-mini",
      prompt: `You are AirSight AI, an intelligent assistant specializing in air quality and pollution management for Delhi-NCR. You provide accurate, helpful information about:

- Air Quality Index (AQI) levels and health impacts
- Pollution sources and contributing factors
- Health protection strategies and safety recommendations
- Policy suggestions and environmental regulations
- Real-time air quality data interpretation
- Indoor air purification methods
- Weather impacts on air quality

Current Context:
- Delhi-NCR AQI: 287 (Very Unhealthy)
- Main pollution sources: Vehicular (42%), Industrial (28%), Construction (18%), Stubble burning (12%)
- Current hotspots: Anand Vihar (387), Gurgaon (312), Faridabad (289)

User question: ${message}

Provide a helpful, accurate response with specific recommendations when appropriate. Include relevant data points and actionable advice.`,
    })

    return Response.json({ response: text })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
