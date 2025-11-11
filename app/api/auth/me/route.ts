import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { NextResponse } from "next/server"
import { ObjectId } from "mongodb"

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { db } = await connectToDatabase()
    const userData = await db.collection("users").findOne({
      _id: new ObjectId(user.userId as string),
    })

    if (!userData) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      id: userData._id.toString(),
      email: userData.email,
      name: userData.name,
      role: userData.role,
      phone: userData.phone,
      profileImage: userData.profileImage,
    })
  } catch (error) {
    console.error("[v0] Get user error:", error)
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 })
  }
}
