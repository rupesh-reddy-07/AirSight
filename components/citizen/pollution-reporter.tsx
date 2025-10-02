"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Camera, MapPin, Send, Upload, CheckCircle } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface PollutionReporterProps {
  user: any
}

export function PollutionReporter({ user }: PollutionReporterProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [reportType, setReportType] = useState("")
  const [location, setLocation] = useState("")
  const [description, setDescription] = useState("")
  const [title, setTitle] = useState("")
  const [severity, setSeverity] = useState("")
  const [userReports, setUserReports] = useState<any[]>([])
  const [reportId, setReportId] = useState("")

  useEffect(() => {
    if (user) {
      fetchUserReports()
    }
  }, [user])

  const fetchUserReports = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from("pollution_reports")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5)

    if (data) {
      setUserReports(data)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const supabase = createClient()

      // Map form values to database schema
      const pollutionTypeMap: { [key: string]: string } = {
        vehicle: "air",
        industrial: "air",
        construction: "air",
        burning: "air",
        other: "other",
      }

      const { data, error } = await supabase
        .from("pollution_reports")
        .insert({
          user_id: user.id,
          title: title || `${reportType} pollution report`,
          description,
          location_name: location,
          pollution_type: pollutionTypeMap[reportType] || "other",
          severity: severity || "medium",
          status: "pending",
        })
        .select()
        .single()

      if (error) throw error

      setReportId(data.id)
      setIsSubmitted(true)

      // Refresh user reports
      fetchUserReports()

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setReportType("")
        setLocation("")
        setDescription("")
        setTitle("")
        setSeverity("")
        setReportId("")
      }, 3000)
    } catch (error) {
      console.error("Error submitting report:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card className="glass-effect border-green-500/20 bg-green-500/5">
        <CardContent className="p-6 text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-semibold text-green-500 mb-2">Report Submitted!</h3>
          <p className="text-muted-foreground mb-4">
            Thank you for reporting. Your submission has been sent to the authorities for review.
          </p>
          <Badge className="bg-green-500">Report ID: #{reportId.slice(0, 8)}</Badge>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass-effect border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Camera className="w-5 h-5 text-primary" />
          <span>Report Pollution Source</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="text-sm font-medium mb-2 block">Report Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief title for your report"
              className="glass-effect bg-transparent"
            />
          </div>

          {/* Report Type */}
          <div>
            <label className="text-sm font-medium mb-2 block">Type of Pollution</label>
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="glass-effect bg-transparent">
                <SelectValue placeholder="Select pollution type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vehicle">Vehicle Emissions</SelectItem>
                <SelectItem value="industrial">Industrial Pollution</SelectItem>
                <SelectItem value="construction">Construction Dust</SelectItem>
                <SelectItem value="burning">Waste/Stubble Burning</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Severity */}
          <div>
            <label className="text-sm font-medium mb-2 block">Severity Level</label>
            <Select value={severity} onValueChange={setSeverity}>
              <SelectTrigger className="glass-effect bg-transparent">
                <SelectValue placeholder="Select severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Location */}
          <div>
            <label className="text-sm font-medium mb-2 block">Location</label>
            <div className="flex space-x-2">
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location or address"
                className="flex-1 glass-effect bg-transparent"
              />
              <Button type="button" size="sm" variant="outline" className="glass-effect bg-transparent">
                <MapPin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium mb-2 block">Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the pollution source, severity, and any other relevant details..."
              className="glass-effect bg-transparent"
              rows={4}
            />
          </div>

          {/* Photo Upload */}
          <div>
            <label className="text-sm font-medium mb-2 block">Photos (Optional)</label>
            <div className="border-2 border-dashed border-border/50 rounded-lg p-6 text-center glass-effect">
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-2">Click to upload photos or drag and drop</p>
              <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
              <Button type="button" size="sm" variant="outline" className="mt-2 glass-effect bg-transparent">
                Choose Files
              </Button>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full gradient-bg"
            disabled={isSubmitting || !reportType || !location || !description}
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Submitting Report...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Send className="w-4 h-4" />
                <span>Submit Report</span>
              </div>
            )}
          </Button>
        </form>

        {/* Recent Reports */}
        {userReports.length > 0 && (
          <div className="mt-6 pt-6 border-t border-border/50">
            <h4 className="font-medium mb-3">Your Recent Reports</h4>
            <div className="space-y-2">
              {userReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-blue-500/10 border border-blue-500/20"
                >
                  <div>
                    <p className="text-sm font-medium">{report.title}</p>
                    <p className="text-xs text-muted-foreground">{new Date(report.created_at).toLocaleDateString()}</p>
                  </div>
                  <Badge
                    className={
                      report.status === "resolved"
                        ? "bg-green-500"
                        : report.status === "reviewing"
                          ? "bg-blue-500"
                          : report.status === "rejected"
                            ? "bg-red-500"
                            : "bg-orange-500"
                    }
                  >
                    {report.status === "pending"
                      ? "Under Review"
                      : report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
