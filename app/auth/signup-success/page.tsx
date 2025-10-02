import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Globe } from "lucide-react"
import Link from "next/link"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card className="glass-effect border-primary/20">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">AirSight</span>
            </div>
            <div className="mx-auto w-16 h-16 glass-effect border-primary/20 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl text-foreground">Welcome to AirSight!</CardTitle>
            <CardDescription className="text-muted-foreground">
              Your account has been created successfully
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              You can now access all AirSight features including AI-powered pollution monitoring, real-time analytics,
              and policy recommendations for Delhi-NCR.
            </p>
            <div className="space-y-2">
              <Link href="/citizen">
                <Button className="w-full gradient-bg text-white">Explore Citizen Portal</Button>
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" className="w-full glass-effect bg-transparent">
                  Sign In
                </Button>
              </Link>
            </div>
            <p className="text-xs text-muted-foreground">Ready to help build a cleaner future for Delhi-NCR</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
