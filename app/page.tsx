import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, MapPin, TrendingUp, Shield, Users, Brain, Zap, Globe } from "lucide-react"
import Link from "next/link"
// import { createClient } from "@/lib/supabase/server"

export default function HomePage() {
  // const supabase = await createClient()
  // const {
  //   data: { user },
  // } = await supabase.auth.getUser()

  // let profile = null
  // if (user) {
  //   const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single()
  //   profile = data
  // }

  const user = null // Temporarily disabled auth
  const profile = null // Temporarily disabled profile

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">AirSight</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              {user ? (
                <>
                  {profile?.role === "admin" && (
                    <Link href="/admin" className="text-muted-foreground hover:text-foreground transition-colors">
                      Admin Panel
                    </Link>
                  )}
                  {(profile?.role === "government" || profile?.role === "admin") && (
                    <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                      Dashboard
                    </Link>
                  )}
                  <Link href="/citizen" className="text-muted-foreground hover:text-foreground transition-colors">
                    Citizen Portal
                  </Link>
                  <span className="text-sm text-muted-foreground">Welcome, {profile?.full_name || user.email}</span>
                  <form action="/auth/signout" method="post">
                    <Button variant="outline" size="sm" type="submit">
                      Sign Out
                    </Button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/citizen" className="text-muted-foreground hover:text-foreground transition-colors">
                    Citizen Portal
                  </Link>
                  <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                    About
                  </Link>
                  <Link href="/auth/login">
                    <Button variant="outline" size="sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/auth/signup">
                    <Button size="sm" className="gradient-bg">
                      Get Started
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 glass-effect border-primary/20" variant="outline">
            AI-Powered Environmental Intelligence
          </Badge>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
            <span className="gradient-text">AI-Driven Pollution</span>
            <br />
            Management for Delhi-NCR
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Identify pollution sources, forecast air quality, and get actionable policy recommendations powered by
            advanced AI and real-time data analytics.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/auth/signup">
              <Button size="lg" className="gradient-bg text-lg px-8 py-6">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/citizen">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass-effect bg-transparent">
                Citizen Portal
                <Users className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* Tagline */}
          <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Identify</span>
            </div>
            <div className="w-px h-4 bg-border"></div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span>Forecast</span>
            </div>
            <div className="w-px h-4 bg-border"></div>
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Act</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Comprehensive <span className="gradient-text">Environmental Intelligence</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced AI algorithms analyze multiple data sources to provide actionable insights for cleaner air
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link href="/ai-sources">
              <Card className="glass-effect border-primary/20 hover:border-primary/40 transition-all duration-300 animate-float cursor-pointer h-full">
                <CardContent className="p-6">
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">AI Source Identification</h3>
                  <p className="text-muted-foreground">
                    Machine learning algorithms identify and categorize pollution sources including vehicles,
                    industries, construction, and agricultural burning.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/forecast">
              <Card
                className="glass-effect border-primary/20 hover:border-primary/40 transition-all duration-300 animate-float cursor-pointer h-full"
                style={{ animationDelay: "0.5s" }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">7-Day AQI Forecasting</h3>
                  <p className="text-muted-foreground">
                    Predictive models combine weather data, historical patterns, and real-time sensors to forecast air
                    quality with 85% accuracy.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/policies">
              <Card
                className="glass-effect border-primary/20 hover:border-primary/40 transition-all duration-300 animate-float cursor-pointer h-full"
                style={{ animationDelay: "1s" }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Policy Recommendations</h3>
                  <p className="text-muted-foreground">
                    AI-generated policy suggestions based on pollution patterns, effectiveness data, and successful
                    interventions from similar regions.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/maps">
              <Card
                className="glass-effect border-primary/20 hover:border-primary/40 transition-all duration-300 animate-float cursor-pointer h-full"
                style={{ animationDelay: "1.5s" }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Interactive Hotspot Maps</h3>
                  <p className="text-muted-foreground">
                    Real-time visualization of pollution hotspots across Delhi-NCR with drill-down capabilities for
                    detailed area analysis.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/citizen">
              <Card
                className="glass-effect border-primary/20 hover:border-primary/40 transition-all duration-300 animate-float cursor-pointer h-full"
                style={{ animationDelay: "2s" }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Citizen Engagement</h3>
                  <p className="text-muted-foreground">
                    Mobile-friendly portal for citizens to report pollution sources, get health alerts, and access
                    personalized safety recommendations.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/real-time-analytics">
              <Card
                className="glass-effect border-primary/20 hover:border-primary/40 transition-all duration-300 animate-float cursor-pointer h-full"
                style={{ animationDelay: "2.5s" }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Real-time Analytics</h3>
                  <p className="text-muted-foreground">
                    Live data processing from 100+ monitoring stations with instant alerts for pollution spikes and
                    emergency situations.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="glass-effect border-primary/20">
            <CardContent className="p-12">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold gradient-text mb-2">100+</div>
                  <div className="text-muted-foreground">Monitoring Stations</div>
                </div>
                <div>
                  <div className="text-4xl font-bold gradient-text mb-2">85%</div>
                  <div className="text-muted-foreground">Forecast Accuracy</div>
                </div>
                <div>
                  <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
                  <div className="text-muted-foreground">Real-time Monitoring</div>
                </div>
                <div>
                  <div className="text-4xl font-bold gradient-text mb-2">50M+</div>
                  <div className="text-muted-foreground">People Protected</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Card className="glass-effect border-primary/20 max-w-4xl mx-auto">
            <CardContent className="p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Transform <span className="gradient-text">Air Quality Management</span>?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join government officials, researchers, and citizens in building a cleaner, healthier future for
                Delhi-NCR through data-driven environmental action.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/signup">
                  <Button size="lg" className="gradient-bg text-lg px-8 py-6">
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/citizen">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass-effect bg-transparent">
                    Try Demo
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border/50">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 gradient-bg rounded flex items-center justify-center">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold gradient-text">AirSight</span>
            </div>
            <div className="text-sm text-muted-foreground">© 2025 AirSight. Powered by AI for a cleaner tomorrow.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
