import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "tenant") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { amount, method, paymentId } = await request.json()

    if (!amount || !method || !paymentId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    const result = await db.collection("payments").updateOne(
      { _id: new ObjectId(paymentId) },
      {
        $set: {
          status: "paid",
          paidDate: new Date(),
          paymentMethod: method,
          transactionId: `TXN${Date.now()}`,
          updatedAt: new Date(),
        },
      },
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 })
    }

    // Get updated payment details
    const payment = await db.collection("payments").findOne({
      _id: new ObjectId(paymentId),
    })

    const tenant = await db.collection("tenants").findOne({
      _id: new ObjectId(payment.tenantId),
    })

    await db.collection("notifications").insertOne({
      userId: payment.ownerId,
      type: "payment",
      title: "Payment Received",
      message: `Rent payment of ₹${amount} received for ${payment.month}`,
      read: false,
      createdAt: new Date(),
    })

    return NextResponse.json({
      success: true,
      transactionId: payment.transactionId,
      amount,
      method,
      status: "completed",
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Payment error:", error)
    return NextResponse.json({ error: "Payment processing failed" }, { status: 500 })
  }
}
