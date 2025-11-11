"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function AnalyticsPage() {
  const revenueData = [
    { month: "Jan", revenue: 35000, target: 40000 },
    { month: "Feb", revenue: 38000, target: 40000 },
    { month: "Mar", revenue: 42000, target: 40000 },
    { month: "Apr", revenue: 40000, target: 40000 },
    { month: "May", revenue: 45000, target: 45000 },
    { month: "Jun", revenue: 48000, target: 45000 },
  ]

  const occupancyData = [
    { month: "Jan", occupancy: 75 },
    { month: "Feb", occupancy: 78 },
    { month: "Mar", occupancy: 82 },
    { month: "Apr", occupancy: 85 },
    { month: "May", occupancy: 88 },
    { month: "Jun", occupancy: 90 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground mt-1">Track your property performance</p>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" fill="hsl(var(--color-primary))" name="Actual Revenue" />
                <Bar dataKey="target" fill="hsl(var(--color-muted))" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Occupancy Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Occupancy Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={occupancyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="occupancy" stroke="hsl(var(--color-primary))" name="Occupancy %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue (6 months)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">₹2,48,000</p>
            <p className="text-xs text-green-600 mt-1">↑ 12% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg Occupancy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">83%</p>
            <p className="text-xs text-green-600 mt-1">↑ 8% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">₹41,333</p>
            <p className="text-xs text-green-600 mt-1">↑ 5% from last period</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
