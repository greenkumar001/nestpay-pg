import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"

// GET payment history for tenant
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "tenant") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { db } = await connectToDatabase()

    // Get tenant info
    const tenant = await db.collection("tenants").findOne({
      userId: new ObjectId(user.userId),
    })

    if (!tenant) {
      return NextResponse.json({ error: "Tenant not found" }, { status: 404 })
    }

    // Get payment history
    const payments = await db
      .collection("payments")
      .find({
        tenantId: new ObjectId(tenant._id),
        status: "paid",
      })
      .sort({ paidDate: -1 })
      .toArray()

    return NextResponse.json(payments)
  } catch (error) {
    console.error("[v0] Get payment history error:", error)
    return NextResponse.json({ error: "Failed to fetch payment history" }, { status: 500 })
  }
}
