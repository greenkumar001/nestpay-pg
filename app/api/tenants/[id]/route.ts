import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { roomNumber, status } = await request.json()
    const tenantId = params.id

    const { db } = await connectToDatabase()

    // Verify tenant belongs to this owner
    const tenant = await db.collection("tenants").findOne({
      _id: new ObjectId(tenantId),
      ownerId: user.userId,
    })

    if (!tenant) {
      return NextResponse.json({ error: "Tenant not found" }, { status: 404 })
    }

    // Update tenant data
    const updateData: any = {}
    if (roomNumber) updateData.roomNumber = roomNumber
    if (status) updateData.status = status

    const result = await db
      .collection("tenants")
      .updateOne({ _id: new ObjectId(tenantId) }, { $set: { ...updateData, updatedAt: new Date() } })

    return NextResponse.json({
      success: true,
      message: "Tenant updated successfully",
    })
  } catch (error) {
    console.error("[v0] Update tenant error:", error)
    return NextResponse.json({ error: "Failed to update tenant" }, { status: 500 })
  }
}
