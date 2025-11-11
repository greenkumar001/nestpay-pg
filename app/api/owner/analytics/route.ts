import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"

// GET analytics data for owner
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { db } = await connectToDatabase()

    // Get all properties for owner
    const properties = await db
      .collection("properties")
      .find({ ownerId: new ObjectId(user.userId) })
      .toArray()

    const propertyIds = properties.map((p) => p._id)

    // Get revenue data
    const payments = await db
      .collection("payments")
      .find({
        propertyId: { $in: propertyIds },
        status: "paid",
      })
      .toArray()

    // Get occupancy data
    const tenants = await db
      .collection("tenants")
      .find({
        propertyId: { $in: propertyIds },
        status: "active",
      })
      .toArray()

    // Calculate analytics
    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0)
    const totalTenants = tenants.length
    const occupancyRate =
      properties.length > 0 ? (tenants.length / properties.reduce((sum, p) => sum + p.totalRooms, 0)) * 100 : 0

    // Group revenue by month
    const revenueByMonth: { [key: string]: number } = {}
    payments.forEach((p) => {
      const month = p.month || new Date(p.paidDate).toISOString().slice(0, 7)
      revenueByMonth[month] = (revenueByMonth[month] || 0) + p.amount
    })

    return NextResponse.json({
      totalRevenue,
      totalTenants,
      totalProperties: properties.length,
      occupancyRate: occupancyRate.toFixed(2),
      revenueByMonth,
      properties,
      tenants,
    })
  } catch (error) {
    console.error("[v0] Get analytics error:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
