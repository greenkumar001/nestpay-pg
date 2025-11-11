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
    const propertyIds = properties.map((p) => p._id)

    // Get all tenants with user details
    const tenants = await db
      .collection("tenants")
      .aggregate([
        { $match: { ownerId: user.userId } },
        {
          $lookup: {
            from: "users",
            localField: "userId",
            foreignField: "_id",
            as: "userDetails",
          },
        },
        { $unwind: "$userDetails" },
      ])
      .toArray()

    // Generate CSV
    const headers = ["Name", "Email", "Phone", "Room Number", "Status", "Check-in Date", "Rent Amount"]
    const rows = tenants.map((t) => [
      t.userDetails.name,
      t.userDetails.email,
      t.userDetails.phone || "N/A",
      t.roomNumber,
      t.status,
      new Date(t.checkInDate).toLocaleDateString(),
      t.rentAmount,
    ])

    const csv = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=tenant-data.csv",
      },
    })
  } catch (error) {
    console.error("[v0] Download tenant data error:", error)
    return NextResponse.json({ error: "Failed to download data" }, { status: 500 })
  }
}
