"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, UserCheck, UserX, Shield, Mail, Phone, MapPin } from "lucide-react"

export function UserManagement() {
  const users = [
    {
      id: "USR-001",
      name: "Rajesh Kumar",
      email: "rajesh.k@email.com",
      phone: "+91 98765 43210",
      location: "Gurgaon",
      role: "citizen",
      status: "active",
      reportsSubmitted: 5,
      joinDate: "2024-12-15",
      lastActive: "2025-01-15",
    },
    {
      id: "USR-002",
      name: "Dr. Priya Sharma",
      email: "priya.sharma@gov.in",
      phone: "+91 98765 43211",
      location: "New Delhi",
      role: "government",
      status: "active",
      reportsSubmitted: 0,
      joinDate: "2024-11-20",
      lastActive: "2025-01-15",
    },
    {
      id: "USR-003",
      name: "Amit Singh",
      email: "amit.singh@email.com",
      phone: "+91 98765 43212",
      location: "Noida",
      role: "citizen",
      status: "suspended",
      reportsSubmitted: 12,
      joinDate: "2024-10-05",
      lastActive: "2025-01-10",
    },
    {
      id: "USR-004",
      name: "Admin User",
      email: "admin@airsight.com",
      phone: "+91 98765 43213",
      location: "Delhi",
      role: "admin",
      status: "active",
      reportsSubmitted: 0,
      joinDate: "2024-09-01",
      lastActive: "2025-01-15",
    },
  ]

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "text-purple-500 bg-purple-500/10 border-purple-500/20"
      case "government":
        return "text-blue-500 bg-blue-500/10 border-blue-500/20"
      case "citizen":
        return "text-green-500 bg-green-500/10 border-green-500/20"
      default:
        return "text-gray-500 bg-gray-500/10 border-gray-500/20"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-500 bg-green-500/10 border-green-500/20"
      case "suspended":
        return "text-red-500 bg-red-500/10 border-red-500/20"
      case "pending":
        return "text-orange-500 bg-orange-500/10 border-orange-500/20"
      default:
        return "text-gray-500 bg-gray-500/10 border-gray-500/20"
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Shield className="w-4 h-4" />
      case "government":
        return <UserCheck className="w-4 h-4" />
      default:
        return <Users className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* User Statistics */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-blue-500">1,247</p>
            <p className="text-sm text-muted-foreground">Total Users</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <UserCheck className="w-6 h-6 text-green-500" />
            </div>
            <p className="text-2xl font-bold text-green-500">1,198</p>
            <p className="text-sm text-muted-foreground">Active Users</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-purple-500" />
            </div>
            <p className="text-2xl font-bold text-purple-500">15</p>
            <p className="text-sm text-muted-foreground">Government Users</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <UserX className="w-6 h-6 text-red-500" />
            </div>
            <p className="text-2xl font-bold text-red-500">34</p>
            <p className="text-sm text-muted-foreground">Suspended Users</p>
          </CardContent>
        </Card>
      </div>

      {/* User List */}
      <div className="space-y-4">
        {users.map((user) => (
          <Card key={user.id} className="glass-effect border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-primary/20 text-primary">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold">{user.name}</h3>
                      <Badge variant="outline" className={getRoleColor(user.role)}>
                        {getRoleIcon(user.role)}
                        <span className="ml-1">{user.role}</span>
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(user.status)}>
                        {user.status}
                      </Badge>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>{user.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{user.location}</span>
                      </div>
                      <div>
                        <span>Reports: {user.reportsSubmitted}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                      <span>Joined: {new Date(user.joinDate).toLocaleDateString()}</span>
                      <span>Last Active: {new Date(user.lastActive).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  {user.status === "active" && (
                    <Button size="sm" variant="outline" className="glass-effect bg-transparent text-red-500">
                      Suspend
                    </Button>
                  )}
                  {user.status === "suspended" && (
                    <Button size="sm" variant="outline" className="glass-effect bg-transparent text-green-500">
                      Activate
                    </Button>
                  )}
                  <Button size="sm" variant="outline" className="glass-effect bg-transparent">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
