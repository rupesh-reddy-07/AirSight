import { LivePollutionDashboard } from "@/components/live-pollution-dashboard"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function LiveTrackingPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="gradient-text">Live Pollution Tracking</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Real-time air quality monitoring across Delhi-NCR with automatic updates every 5 seconds
          </p>
        </div>

        <LivePollutionDashboard />
      </div>
    </div>
  )
}
