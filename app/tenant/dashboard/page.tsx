"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, AlertCircle, CheckCircle, Calendar } from "lucide-react"
import Link from "next/link"

interface TenantData {
  _id: string
  name: string
  email: string
  property: {
    name: string
    monthlyRent: number
  }
  room: string
  joinDate: string
}

interface Payment {
  _id: string
  month: string
  amount: number
  date: string
  status: "paid" | "pending"
}

export default function TenantDashboard() {
  const [tenantInfo, setTenantInfo] = useState<TenantData | null>(null)
  const [payments, setPayments] = useState<Payment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchTenantData = async () => {
      try {
        const [userRes, paymentsRes] = await Promise.all([fetch("/api/auth/me"), fetch("/api/payments/history")])

        if (!userRes.ok || !paymentsRes.ok) {
          throw new Error("Failed to fetch data")
        }

        const userData = await userRes.json()
        const paymentsData = await paymentsRes.json()

        setTenantInfo(userData.user)
        setPayments(paymentsData.payments || [])
      } catch (err) {
        console.error("[v0] Error fetching tenant data:", err)
        setError("Failed to load dashboard data")
      } finally {
        setIsLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (isLoading) {
    return <div className="text-center py-12">Loading dashboard...</div>
  }

  if (error) {
    return <div className="text-center py-12 text-destructive">{error}</div>
  }

  if (!tenantInfo) {
    return <div className="text-center py-12">No tenant data found</div>
  }

  // Calculate current payment info
  const currentPayment = {
    dueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5).toISOString().split("T")[0],
    amount: tenantInfo.property.monthlyRent,
    status: "pending" as const,
    daysUntilDue: Math.ceil(
      (new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5).getTime() - new Date().getTime()) /
        (1000 * 60 * 60 * 24),
    ),
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Welcome, {tenantInfo.name}!</h1>
        <p className="text-muted-foreground mt-1">
          {tenantInfo.property.name} • Room {tenantInfo.room}
        </p>
      </div>

      {/* Current Rent Status */}
      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Current Rent Due</span>
            <AlertCircle className="w-5 h-5 text-orange-500" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Amount Due</p>
              <p className="text-3xl font-bold text-foreground">₹{currentPayment.amount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Due Date</p>
              <p className="text-2xl font-bold text-foreground">{currentPayment.dueDate}</p>
              <p className="text-xs text-orange-600 mt-1">{currentPayment.daysUntilDue} days remaining</p>
            </div>
            <div className="flex items-end">
              <Link href="/tenant/payments" className="w-full">
                <Button className="w-full bg-primary hover:bg-primary/90 gap-2">
                  <CreditCard className="w-4 h-4" />
                  Pay Now
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Payment History */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {payments.length > 0 ? (
                payments.map((payment) => (
                  <div key={payment._id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          payment.status === "paid"
                            ? "bg-green-100 dark:bg-green-950"
                            : "bg-orange-100 dark:bg-orange-950"
                        }`}
                      >
                        <CheckCircle
                          className={`w-5 h-5 ${payment.status === "paid" ? "text-green-600" : "text-orange-600"}`}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{payment.month}</p>
                        <p className="text-sm text-muted-foreground">{payment.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">₹{payment.amount.toLocaleString()}</p>
                      <p className={`text-xs ${payment.status === "paid" ? "text-green-600" : "text-orange-600"}`}>
                        {payment.status === "paid" ? "Paid" : "Pending"}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No payment history</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Info */}
        <Card>
          <CardHeader>
            <CardTitle>Accommodation Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Property</p>
              <p className="font-medium text-foreground">{tenantInfo.property.name}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Room Number</p>
              <p className="font-medium text-foreground">{tenantInfo.room}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Monthly Rent</p>
              <p className="font-medium text-foreground">₹{tenantInfo.property.monthlyRent.toLocaleString()}</p>
            </div>
            <div className="pt-4 border-t border-border">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Calendar className="w-4 h-4" />
                View Lease
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
