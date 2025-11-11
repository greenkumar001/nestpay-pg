import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"

// POST add message to ticket
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { message } = await request.json()
    if (!message) {
      return NextResponse.json({ error: "Message required" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    const result = await db.collection("tickets").updateOne(
      { _id: new ObjectId(params.id) },
      {
        $push: {
          messages: {
            userId: new ObjectId(user.userId),
            message,
            timestamp: new Date(),
          },
        },
        $set: { updatedAt: new Date() },
      },
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: "Message added" })
  } catch (error) {
    console.error("[v0] Add message error:", error)
    return NextResponse.json({ error: "Failed to add message" }, { status: 500 })
  }
}
