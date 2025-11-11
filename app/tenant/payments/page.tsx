"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, Smartphone, Banknote, CheckCircle, Loader2 } from "lucide-react"

export default function PaymentsPage() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const pendingPayments = [{ id: 1, month: "November 2025", amount: 5000, dueDate: "2025-11-05", daysOverdue: 0 }]

  const paymentMethods = [
    { id: "upi", name: "UPI", icon: Smartphone, description: "Pay via UPI" },
    { id: "card", name: "Debit/Credit Card", icon: CreditCard, description: "Pay via Card" },
    { id: "bank", name: "Bank Transfer", icon: Banknote, description: "Direct Bank Transfer" },
  ]

  const handlePayment = async () => {
    setIsProcessing(true)
    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: 5000,
          method: selectedMethod,
          tenantId: 1,
          month: "November 2025",
        }),
      })

      if (response.ok) {
        setShowConfirmation(true)
      }
    } catch (error) {
      console.error("Payment failed:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Payments</h1>
        <p className="text-muted-foreground mt-1">Manage your rent payments</p>
      </div>

      {/* Pending Payments */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Payments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pendingPayments.map((payment) => (
              <div key={payment.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-foreground">{payment.month}</h3>
                    <p className="text-sm text-muted-foreground">Due: {payment.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">₹{payment.amount.toLocaleString()}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200 rounded-full text-xs font-medium">
                      Pending
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Select Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {paymentMethods.map((method) => {
              const Icon = method.icon
              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    selectedMethod === method.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <Icon className="w-8 h-8 text-primary mb-2" />
                  <p className="font-semibold text-foreground">{method.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{method.description}</p>
                </button>
              )
            })}
          </div>

          {selectedMethod && !showConfirmation && (
            <Button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full bg-primary hover:bg-primary/90 gap-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Proceed to Payment"
              )}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Payment Confirmation */}
      {showConfirmation && (
        <Card className="border-2 border-green-200 bg-green-50 dark:bg-green-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
              <CheckCircle className="w-5 h-5" />
              Payment Successful
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-white dark:bg-card p-4 rounded-lg space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount Paid:</span>
                <span className="font-bold text-foreground">₹5,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment Method:</span>
                <span className="font-bold text-foreground">
                  {paymentMethods.find((m) => m.id === selectedMethod)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transaction ID:</span>
                <span className="font-bold text-foreground">TXN{Date.now()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date & Time:</span>
                <span className="font-bold text-foreground">{new Date().toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-sm text-green-800 dark:text-green-200">
                A confirmation email and SMS have been sent to you. Your payment has been recorded successfully.
              </p>
            </div>
            <Button onClick={() => setShowConfirmation(false)} className="w-full bg-primary hover:bg-primary/90">
              Done
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { month: "October 2025", amount: 5000, date: "2025-10-05", status: "paid" },
              { month: "September 2025", amount: 5000, date: "2025-09-05", status: "paid" },
              { month: "August 2025", amount: 5000, date: "2025-08-05", status: "paid" },
              { month: "July 2025", amount: 5000, date: "2025-07-05", status: "paid" },
            ].map((payment, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-foreground">{payment.month}</p>
                    <p className="text-sm text-muted-foreground">{payment.date}</p>
                  </div>
                </div>
                <p className="font-bold text-foreground">₹{payment.amount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
