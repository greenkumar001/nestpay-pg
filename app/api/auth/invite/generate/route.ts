import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import crypto from "crypto"
import { getCurrentUser } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { propertyId, roomNumber, email } = await request.json()

    if (!propertyId || !roomNumber || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    // Check property exists and belongs to owner
    const property = await db.collection("properties").findOne({
      _id: new ObjectId(propertyId),
      ownerId: user.userId,
    })

    if (!property) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 })
    }

    // Check occupancy
    if (property.occupiedRooms >= property.totalCapacity) {
      return NextResponse.json({ error: "Property is at full capacity" }, { status: 400 })
    }

    // Generate unique invite token
    const token = crypto.randomBytes(32).toString("hex")
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

    // Create invite with room number
    const result = await db.collection("invites").insertOne({
      ownerId: new ObjectId(user.userId),
      propertyId: new ObjectId(propertyId),
      roomNumber,
      email,
      token,
      status: "pending",
      createdAt: new Date(),
      expiresAt,
    })

    // Generate invite link
    const inviteLink = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/auth/accept-invite?token=${token}`

    return NextResponse.json({
      success: true,
      inviteId: result.insertedId.toString(),
      inviteLink,
      email,
      roomNumber,
      expiresAt,
    })
  } catch (error) {
    console.error("[v0] Generate invite error:", error)
    return NextResponse.json({ error: "Failed to generate invite" }, { status: 500 })
  }
}
