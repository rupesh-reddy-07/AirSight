"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Eye, MapPin, Calendar, User, MessageSquare, CheckCircle, XCircle, Clock } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface ReportsManagementProps {
  reports: any[]
  searchQuery: string
  statusFilter: string
}

export function ReportsManagement({ reports, searchQuery, statusFilter }: ReportsManagementProps) {
  const [selectedReport, setSelectedReport] = useState<any>(null)
  const [isUpdating, setIsUpdating] = useState(false)

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      searchQuery === "" ||
      report.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.location_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (report.profiles?.full_name || "").toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || report.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-orange-500 bg-orange-500/10 border-orange-500/20"
      case "reviewing":
        return "text-blue-500 bg-blue-500/10 border-blue-500/20"
      case "resolved":
        return "text-green-500 bg-green-500/10 border-green-500/20"
      case "rejected":
        return "text-red-500 bg-red-500/10 border-red-500/20"
      default:
        return "text-gray-500 bg-gray-500/10 border-gray-500/20"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "text-red-500"
      case "high":
        return "text-orange-500"
      case "medium":
        return "text-yellow-500"
      case "low":
        return "text-green-500"
      default:
        return "text-gray-500"
    }
  }

  const handleStatusUpdate = async (reportId: string, newStatus: string) => {
    setIsUpdating(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from("pollution_reports")
        .update({
          status: newStatus,
          updated_at: new Date().toISOString(),
        })
        .eq("id", reportId)

      if (error) throw error

      // Refresh the page to show updated data
      window.location.reload()
    } catch (error) {
      console.error("Error updating report status:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.map((report) => (
          <Card key={report.id} className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold">#{report.id.slice(0, 8)}</h3>
                    <Badge variant="outline" className={getStatusColor(report.status)}>
                      {report.status.replace("-", " ")}
                    </Badge>
                    <Badge variant="outline" className={`${getPriorityColor(report.severity)} border-current`}>
                      {report.severity} priority
                    </Badge>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{report.location_name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>{report.profiles?.full_name || "Anonymous"}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(report.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4" />
                      <span>{report.pollution_type} pollution</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="glass-effect bg-transparent">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl glass-effect bg-background border-primary/20">
                      <DialogHeader>
                        <DialogTitle>Report Details - #{report.id.slice(0, 8)}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium">Title</label>
                            <p className="text-sm text-muted-foreground">{report.title}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Location</label>
                            <p className="text-sm text-muted-foreground">{report.location_name}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Reporter</label>
                            <p className="text-sm text-muted-foreground">
                              {report.profiles?.full_name || "Anonymous"} ({report.profiles?.email || "N/A"})
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Date Reported</label>
                            <p className="text-sm text-muted-foreground">
                              {new Date(report.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Pollution Type</label>
                            <p className="text-sm text-muted-foreground">{report.pollution_type}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Severity</label>
                            <p className="text-sm text-muted-foreground">{report.severity}</p>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Description</label>
                          <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                        </div>
                        {report.resolution_notes && (
                          <div>
                            <label className="text-sm font-medium text-green-500">Resolution Notes</label>
                            <p className="text-sm text-muted-foreground mt-1">{report.resolution_notes}</p>
                          </div>
                        )}
                        <div className="flex space-x-2 pt-4">
                          {report.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                className="bg-blue-500 hover:bg-blue-600"
                                onClick={() => handleStatusUpdate(report.id, "reviewing")}
                                disabled={isUpdating}
                              >
                                <Clock className="w-4 h-4 mr-2" />
                                Start Review
                              </Button>
                              <Button
                                size="sm"
                                className="bg-green-500 hover:bg-green-600"
                                onClick={() => handleStatusUpdate(report.id, "resolved")}
                                disabled={isUpdating}
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Mark Resolved
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleStatusUpdate(report.id, "rejected")}
                                disabled={isUpdating}
                              >
                                <XCircle className="w-4 h-4 mr-2" />
                                Reject
                              </Button>
                            </>
                          )}
                          {report.status === "reviewing" && (
                            <>
                              <Button
                                size="sm"
                                className="bg-green-500 hover:bg-green-600"
                                onClick={() => handleStatusUpdate(report.id, "resolved")}
                                disabled={isUpdating}
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Mark Resolved
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleStatusUpdate(report.id, "rejected")}
                                disabled={isUpdating}
                              >
                                <XCircle className="w-4 h-4 mr-2" />
                                Reject
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">{report.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <Card className="glass-effect border-primary/20">
          <CardContent className="p-12 text-center">
            <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Reports Found</h3>
            <p className="text-muted-foreground">No reports match your current search and filter criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
