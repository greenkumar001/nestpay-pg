import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { db } = await connectToDatabase()

    // Get all properties for this owner
    const properties = await db.collection("properties").find({ ownerId: user.userId }).toArray()

    // Get all payments for this owner
    const payments = await db.collection("payments").find({ ownerId: user.userId }).toArray()

    // Calculate revenue by property
    const revenueByProperty = properties.map((prop) => {
      const propPayments = payments.filter((p) => p.propertyId.toString() === prop._id.toString())
      const totalRevenue = propPayments.reduce((sum, p) => sum + (p.status === "paid" ? p.amount : 0), 0)
      const pendingRevenue = propPayments.reduce((sum, p) => sum + (p.status === "pending" ? p.amount : 0), 0)

      return {
        propertyName: prop.name,
        address: prop.address,
        occupiedRooms: prop.occupiedRooms,
        totalCapacity: prop.totalCapacity,
        totalRevenue,
        pendingRevenue,
        totalExpected: propPayments.reduce((sum, p) => sum + p.amount, 0),
      }
    })

    // Generate CSV
    const headers = [
      "Property Name",
      "Address",
      "Occupied Rooms",
      "Total Capacity",
      "Total Revenue",
      "Pending Revenue",
      "Total Expected",
    ]
    const rows = revenueByProperty.map((r) => [
      r.propertyName,
      r.address,
      r.occupiedRooms,
      r.totalCapacity,
      r.totalRevenue,
      r.pendingRevenue,
      r.totalExpected,
    ])

    const csv = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=revenue-report.csv",
      },
    })
  } catch (error) {
    console.error("[v0] Download revenue error:", error)
    return NextResponse.json({ error: "Failed to download revenue report" }, { status: 500 })
  }
}
