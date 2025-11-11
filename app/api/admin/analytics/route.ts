import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

// GET platform analytics (admin only)
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { db } = await connectToDatabase()

    // Get counts
    const totalUsers = await db.collection("users").countDocuments()
    const totalOwners = await db.collection("users").countDocuments({ role: "owner" })
    const totalTenants = await db.collection("users").countDocuments({ role: "tenant" })
    const totalProperties = await db.collection("properties").countDocuments()
    const totalPayments = await db.collection("payments").countDocuments()

    // Get revenue
    const payments = await db.collection("payments").find({ status: "paid" }).toArray()

    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0)

    // Get payment status distribution
    const paymentStatus = await db
      .collection("payments")
      .aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ])
      .toArray()

    // Get user growth by month
    const userGrowth = await db
      .collection("users")
      .aggregate([
        {
          $group: {
            _id: {
              $dateToString: { format: "%Y-%m", date: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ])
      .toArray()

    return NextResponse.json({
      totalUsers,
      totalOwners,
      totalTenants,
      totalProperties,
      totalPayments,
      totalRevenue,
      paymentStatus,
      userGrowth,
    })
  } catch (error) {
    console.error("[v0] Get admin analytics error:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
