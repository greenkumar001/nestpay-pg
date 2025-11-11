import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { db } = await connectToDatabase()

    // Get all payments for this owner's tenants
    const payments = await db
      .collection("payments")
      .aggregate([
        { $match: { ownerId: user.userId } },
        {
          $lookup: {
            from: "tenants",
            localField: "tenantId",
            foreignField: "_id",
            as: "tenantDetails",
          },
        },
        { $unwind: "$tenantDetails" },
        {
          $lookup: {
            from: "users",
            localField: "tenantDetails.userId",
            foreignField: "_id",
            as: "userDetails",
          },
        },
        { $unwind: "$userDetails" },
      ])
      .toArray()

    // Generate CSV
    const headers = ["Tenant Name", "Room Number", "Month", "Amount", "Status", "Due Date", "Paid Date"]
    const rows = payments.map((p) => [
      p.userDetails.name,
      p.tenantDetails.roomNumber,
      p.month,
      p.amount,
      p.status,
      new Date(p.dueDate).toLocaleDateString(),
      p.paidDate ? new Date(p.paidDate).toLocaleDateString() : "N/A",
    ])

    const csv = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=payment-slips.csv",
      },
    })
  } catch (error) {
    console.error("[v0] Download payment slips error:", error)
    return NextResponse.json({ error: "Failed to download slips" }, { status: 500 })
  }
}
