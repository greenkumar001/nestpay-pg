import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const ownerId = request.nextUrl.searchParams.get("ownerId")

    if (!ownerId) {
      return NextResponse.json({ error: "Owner ID required" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    // Get all invites for owner
    const invites = await db
      .collection("invites")
      .find({ ownerId: new ObjectId(ownerId) })
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json({
      success: true,
      invites: invites.map((invite) => ({
        id: invite._id.toString(),
        email: invite.email,
        status: invite.status,
        createdAt: invite.createdAt,
        expiresAt: invite.expiresAt,
        acceptedAt: invite.acceptedAt,
      })),
    })
  } catch (error) {
    console.error("[v0] List invites error:", error)
    return NextResponse.json({ error: "Failed to fetch invites" }, { status: 500 })
  }
}
