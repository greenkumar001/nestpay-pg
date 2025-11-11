import { getCurrentUser } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"

// GET all tickets for user
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { db } = await connectToDatabase()

    const query: any = {}

    if (user.role === "owner") {
      query.ownerId = user.userId
    } else if (user.role === "tenant") {
      query.tenantId = user.userId
    }

    const tickets = await db.collection("tickets").find(query).sort({ createdAt: -1 }).toArray()

    return NextResponse.json(tickets)
  } catch (error) {
    console.error("[v0] Get tickets error:", error)
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 })
  }
}

// POST create new ticket
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "tenant") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { propertyId, title, description, priority } = await request.json()

    if (!propertyId || !title || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    // Get tenant info
    const tenant = await db.collection("tenants").findOne({
      userId: new ObjectId(user.userId),
    })

    if (!tenant) {
      return NextResponse.json({ error: "Tenant not found" }, { status: 404 })
    }

    // Get property owner
    const property = await db.collection("properties").findOne({
      _id: new ObjectId(propertyId),
    })

    if (!property) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 })
    }

    const result = await db.collection("tickets").insertOne({
      propertyId: new ObjectId(propertyId),
      tenantId: new ObjectId(user.userId),
      ownerId: new ObjectId(property.ownerId),
      title,
      description,
      priority: priority || "medium",
      status: "open",
      messages: [
        {
          userId: new ObjectId(user.userId),
          message: description,
          timestamp: new Date(),
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    // Create notification for owner
    await db.collection("notifications").insertOne({
      userId: new ObjectId(property.ownerId),
      type: "ticket",
      title: "New Support Ticket",
      message: `New ticket: ${title}`,
      read: false,
      createdAt: new Date(),
    })

    return NextResponse.json(
      {
        id: result.insertedId.toString(),
        propertyId,
        title,
        description,
        priority,
        status: "open",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Create ticket error:", error)
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 })
  }
}
