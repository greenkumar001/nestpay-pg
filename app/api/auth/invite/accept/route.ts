import { connectToDatabase } from "@/lib/db"
import { createToken, setAuthCookie } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const { token, name, password, confirmPassword } = await request.json()

    if (!token || !name || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (password !== confirmPassword) {
      return NextResponse.json({ error: "Passwords do not match" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    // Find invite
    const invite = await db.collection("invites").findOne({ token, status: "pending" })

    if (!invite) {
      return NextResponse.json({ error: "Invalid or expired invite" }, { status: 400 })
    }

    if (new Date() > invite.expiresAt) {
      await db.collection("invites").updateOne({ _id: invite._id }, { $set: { status: "expired" } })
      return NextResponse.json({ error: "Invite has expired" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await db.collection("users").findOne({ email: invite.email })
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create tenant user
    const userResult = await db.collection("users").insertOne({
      email: invite.email,
      password: hashedPassword,
      name,
      role: "tenant",
      phone: "",
      profileImage: "",
      ownerId: invite.ownerId,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    await db.collection("tenants").insertOne({
      userId: userResult.insertedId,
      propertyId: invite.propertyId,
      ownerId: invite.ownerId,
      roomNumber: invite.roomNumber,
      checkInDate: new Date(),
      rentAmount: 0,
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    await db
      .collection("properties")
      .updateOne({ _id: new ObjectId(invite.propertyId) }, { $inc: { occupiedRooms: 1 } })

    // Mark invite as accepted
    await db
      .collection("invites")
      .updateOne({ _id: invite._id }, { $set: { status: "accepted", acceptedAt: new Date() } })

    // Create token
    const authToken = await createToken({
      userId: userResult.insertedId.toString(),
      email: invite.email,
      role: "tenant",
    })

    // Set cookie
    await setAuthCookie(authToken)

    return NextResponse.json({
      success: true,
      user: {
        id: userResult.insertedId.toString(),
        email: invite.email,
        name,
        role: "tenant",
      },
    })
  } catch (error) {
    console.error("[v0] Accept invite error:", error)
    return NextResponse.json({ error: "Failed to accept invite" }, { status: 500 })
  }
}
