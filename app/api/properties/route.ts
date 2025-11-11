import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

// GET all properties for owner
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { db } = await connectToDatabase()
    const properties = await db.collection("properties").find({ ownerId: user.userId }).toArray()

    return NextResponse.json(properties)
  } catch (error) {
    console.error("[v0] Get properties error:", error)
    return NextResponse.json({ error: "Failed to fetch properties" }, { status: 500 })
  }
}

// POST create new property
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { name, address, city, state, pincode, totalRooms } = await request.json()

    if (!name || !address || !city || !state || !pincode || !totalRooms) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { db } = await connectToDatabase()
    const result = await db.collection("properties").insertOne({
      ownerId: user.userId,
      name,
      address,
      city,
      state,
      pincode,
      totalRooms,
      occupiedRooms: 0,
      monthlyRevenue: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    return NextResponse.json(
      {
        id: result.insertedId.toString(),
        ownerId: user.userId,
        name,
        address,
        city,
        state,
        pincode,
        totalRooms,
        occupiedRooms: 0,
        monthlyRevenue: 0,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Create property error:", error)
    return NextResponse.json({ error: "Failed to create property" }, { status: 500 })
  }
}
