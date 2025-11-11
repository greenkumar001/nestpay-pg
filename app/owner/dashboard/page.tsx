"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Users, CreditCard, AlertCircle, ArrowUpRight, Home } from "lucide-react"
import Link from "next/link"

interface Property {
  _id: string
  name: string
  occupiedRooms: number
  totalCapacity: number
  monthlyRevenue: number
}

interface Tenant {
  _id: string
  userDetails: {
    name: string
  }
}

interface Activity {
  id: string
  type: string
  message: string
  time: string
}

export default function OwnerDashboard() {
  const [stats, setStats] = useState({
    totalProperties: 0,
    activeTenants: 0,
    monthlyRevenue: 0,
    pendingPayments: 0,
    totalCapacity: 0,
    occupiedRooms: 0,
    remainingCapacity: 0,
  })
  const [recentActivity, setRecentActivity] = useState<Activity[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [propertiesRes, tenantsRes] = await Promise.all([fetch("/api/properties"), fetch("/api/tenants")])

        if (!propertiesRes.ok || !tenantsRes.ok) {
          throw new Error("Failed to fetch data")
        }

        const properties: Property[] = await propertiesRes.json()
        const tenants: Tenant[] = await tenantsRes.json()

        const totalRevenue = properties.reduce((sum, p) => sum + p.monthlyRevenue, 0)
        const totalOccupied = properties.reduce((sum, p) => sum + p.occupiedRooms, 0)
        const totalCapacity = properties.reduce((sum, p) => sum + p.totalCapacity, 0)

        setStats({
          totalProperties: properties.length,
          activeTenants: tenants.length,
          monthlyRevenue: totalRevenue,
          pendingPayments: 0,
          totalCapacity,
          occupiedRooms: totalOccupied,
          remainingCapacity: totalCapacity - totalOccupied,
        })

        const activities: Activity[] = properties.slice(0, 3).map((p, idx) => ({
          id: p._id,
          type: "property",
          message: `${p.name} - ${p.occupiedRooms}/${p.totalCapacity} rooms occupied (${stats.remainingCapacity} remaining)`,
          time: `${idx + 1} day${idx > 0 ? "s" : ""} ago`,
        }))

        setRecentActivity(activities)
      } catch (error) {
        console.error("[v0] Error fetching dashboard data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const statCards = [
    {
      title: "Total Properties",
      value: stats.totalProperties,
      icon: Building2,
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: "Active Tenants",
      value: stats.activeTenants,
      icon: Users,
      color: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950",
    },
    {
      title: "Monthly Revenue",
      value: `₹${stats.monthlyRevenue.toLocaleString()}`,
      icon: CreditCard,
      color: "text-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-950",
    },
    {
      title: "Pending Payments",
      value: stats.pendingPayments,
      icon: AlertCircle,
      color: "text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-950",
    },
  ]

  if (isLoading) {
    return <div className="text-center py-12">Loading dashboard...</div>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome back, Owner!</h1>
          <p className="text-muted-foreground mt-1">Here's your property overview</p>
        </div>
        <Link href="/owner/properties">
          <Button className="bg-primary hover:bg-primary/90">Add Property</Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <Card key={idx}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`${stat.bgColor} p-2 rounded-lg`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Home className="w-4 h-4" />
              Total Capacity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCapacity}</div>
            <p className="text-xs text-muted-foreground">total rooms available</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="w-4 h-4" />
              Occupied Rooms
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.occupiedRooms}</div>
            <p className="text-xs text-muted-foreground">currently occupied</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Remaining Capacity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.remainingCapacity}</div>
            <p className="text-xs text-muted-foreground">rooms available</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-4 pb-4 border-b border-border last:border-0">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{activity.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No recent activity</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/owner/properties">
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <Building2 className="w-4 h-4 mr-2" />
                Manage Properties
              </Button>
            </Link>
            <Link href="/owner/tenants">
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <Users className="w-4 h-4 mr-2" />
                View Tenants
              </Button>
            </Link>
            <Link href="/owner/analytics">
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <ArrowUpRight className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
