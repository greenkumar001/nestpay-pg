import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"

// GET all rooms for a property
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const propertyId = request.nextUrl.searchParams.get("propertyId")
    if (!propertyId) {
      return NextResponse.json({ error: "Property ID required" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    // Verify property belongs to owner
    const property = await db.collection("properties").findOne({
      _id: new ObjectId(propertyId),
      ownerId: user.userId,
    })

    if (!property) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 })
    }

    const rooms = await db
      .collection("rooms")
      .find({ propertyId: new ObjectId(propertyId) })
      .toArray()

    return NextResponse.json(rooms)
  } catch (error) {
    console.error("[v0] Get rooms error:", error)
    return NextResponse.json({ error: "Failed to fetch rooms" }, { status: 500 })
  }
}

// POST create new room
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { propertyId, roomNumber, capacity, rentAmount } = await request.json()

    if (!propertyId || !roomNumber || !capacity || !rentAmount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    // Verify property belongs to owner
    const property = await db.collection("properties").findOne({
      _id: new ObjectId(propertyId),
      ownerId: user.userId,
    })

    if (!property) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 })
    }

    const result = await db.collection("rooms").insertOne({
      propertyId: new ObjectId(propertyId),
      roomNumber,
      capacity,
      rentAmount,
      isOccupied: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    return NextResponse.json(
      {
        id: result.insertedId.toString(),
        propertyId,
        roomNumber,
        capacity,
        rentAmount,
        isOccupied: false,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Create room error:", error)
    return NextResponse.json({ error: "Failed to create room" }, { status: 500 })
  }
}
