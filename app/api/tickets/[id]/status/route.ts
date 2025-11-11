import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"

// PUT update ticket status
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { status } = await request.json()
    if (!["open", "in-progress", "resolved"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    const result = await db
      .collection("tickets")
      .updateOne(
        { _id: new ObjectId(params.id), ownerId: new ObjectId(user.userId) },
        { $set: { status, updatedAt: new Date() } },
      )

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, status })
  } catch (error) {
    console.error("[v0] Update ticket status error:", error)
    return NextResponse.json({ error: "Failed to update ticket" }, { status: 500 })
  }
}
