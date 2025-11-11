"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function AnalyticsPage() {
  const revenueData = [
    { month: "Jan", revenue: 180000, target: 200000 },
    { month: "Feb", revenue: 220000, target: 200000 },
    { month: "Mar", revenue: 250000, target: 200000 },
    { month: "Apr", revenue: 240000, target: 250000 },
    { month: "May", revenue: 280000, target: 250000 },
    { month: "Jun", revenue: 320000, target: 300000 },
  ]

  const userGrowth = [
    { month: "Jan", owners: 20, tenants: 80 },
    { month: "Feb", owners: 28, tenants: 110 },
    { month: "Mar", owners: 35, tenants: 145 },
    { month: "Apr", owners: 42, tenants: 180 },
    { month: "May", owners: 48, tenants: 220 },
    { month: "Jun", owners: 55, tenants: 260 },
  ]

  const paymentStatus = [
    { name: "Paid", value: 85, fill: "#10b981" },
    { name: "Pending", value: 12, fill: "#f59e0b" },
    { name: "Overdue", value: 3, fill: "#ef4444" },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground mt-1">Platform-wide analytics and insights</p>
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

        {/* User Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="owners" stroke="hsl(var(--color-primary))" name="Owners" />
                <Line type="monotone" dataKey="tenants" stroke="hsl(var(--color-secondary))" name="Tenants" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Payment Status */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={paymentStatus} cx="50%" cy="50%" labelLine={false} label outerRadius={80} dataKey="value">
                  {paymentStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Key Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Avg Revenue per Property</span>
                <span className="font-bold text-foreground">₹7,619</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Avg Occupancy Rate</span>
                <span className="font-bold text-foreground">87%</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-sm text-muted-foreground">Payment Success Rate</span>
                <span className="font-bold text-foreground">97%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Avg Tenant Retention</span>
                <span className="font-bold text-foreground">92%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
