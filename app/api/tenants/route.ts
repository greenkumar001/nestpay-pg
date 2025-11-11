import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

// GET all tenants for owner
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

    // Get all tenants in these properties
    const tenants = await db
      .collection("tenants")
      .aggregate([
        { $match: { propertyId: { $in: propertyIds } } },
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

    return NextResponse.json(tenants)
  } catch (error) {
    console.error("[v0] Get tenants error:", error)
    return NextResponse.json({ error: "Failed to fetch tenants" }, { status: 500 })
  }
}
