"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Home, LogOut, Menu, X, Building2, Users, CreditCard, AlertCircle, TrendingUp } from "lucide-react"

const revenueData = [
  { month: "Jan", revenue: 45000, collected: 42000 },
  { month: "Feb", revenue: 52000, collected: 50000 },
  { month: "Mar", revenue: 48000, collected: 48000 },
  { month: "Apr", revenue: 61000, collected: 58000 },
  { month: "May", revenue: 55000, collected: 55000 },
  { month: "Jun", revenue: 67000, collected: 65000 },
]

const occupancyData = [
  { name: "Occupied", value: 24, fill: "hsl(var(--color-primary))" },
  { name: "Vacant", value: 6, fill: "hsl(var(--color-muted))" },
]

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [userRole] = useState<"owner" | "tenant">("owner")

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "w-64" : "w-20"} bg-card border-r border-border transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className={`flex items-center gap-2 ${!sidebarOpen && "justify-center w-full"}`}>
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-primary-foreground" />
            </div>
            {sidebarOpen && <span className="font-bold text-foreground">NestPay</span>}
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { icon: Building2, label: "Dashboard", href: "/dashboard" },
            { icon: Users, label: "Tenants", href: "/dashboard/tenants" },
            { icon: CreditCard, label: "Payments", href: "/dashboard/payments" },
            { icon: AlertCircle, label: "Tickets", href: "/dashboard/tickets" },
          ].map((item) => (
            <Link key={item.label} href={item.href}>
              <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted transition-colors text-foreground">
                <item.icon className="w-5 h-5" />
                {sidebarOpen && <span className="text-sm">{item.label}</span>}
              </button>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors">
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="text-sm">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome back, Owner</span>
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full"></div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground">Welcome to your PG management dashboard</p>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { label: "Total Properties", value: "3", icon: Building2, color: "from-primary" },
                { label: "Total Tenants", value: "24", icon: Users, color: "from-secondary" },
                { label: "Monthly Revenue", value: "₹67,000", icon: CreditCard, color: "from-accent" },
                { label: "Pending Payments", value: "₹2,000", icon: TrendingUp, color: "from-destructive" },
              ].map((stat, idx) => (
                <Card key={idx} className="border border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                      </div>
                      <div
                        className={`w-12 h-12 bg-gradient-to-br ${stat.color} to-transparent rounded-lg flex items-center justify-center opacity-20`}
                      >
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 border border-border">
                <CardHeader>
                  <CardTitle>Revenue Trend</CardTitle>
                  <CardDescription>Monthly revenue vs collected payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--color-card))",
                          border: "1px solid hsl(var(--color-border))",
                        }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="revenue" stroke="hsl(var(--color-primary))" strokeWidth={2} />
                      <Line type="monotone" dataKey="collected" stroke="hsl(var(--color-secondary))" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border border-border">
                <CardHeader>
                  <CardTitle>Occupancy Rate</CardTitle>
                  <CardDescription>Current room occupancy</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={occupancyData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {occupancyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Occupied</span>
                      <span className="font-semibold text-foreground">24 rooms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vacant</span>
                      <span className="font-semibold text-foreground">6 rooms</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="border border-border">
              <CardHeader>
                <CardTitle>Recent Payments</CardTitle>
                <CardDescription>Latest payment transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { tenant: "Raj Kumar", amount: "₹5,000", date: "Today", status: "Completed" },
                    { tenant: "Priya Singh", amount: "₹5,000", date: "Yesterday", status: "Completed" },
                    { tenant: "Amit Patel", amount: "₹5,000", date: "2 days ago", status: "Pending" },
                  ].map((payment, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium text-foreground">{payment.tenant}</p>
                        <p className="text-sm text-muted-foreground">{payment.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{payment.amount}</p>
                        <p
                          className={`text-xs ${payment.status === "Completed" ? "text-green-600" : "text-yellow-600"}`}
                        >
                          {payment.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
