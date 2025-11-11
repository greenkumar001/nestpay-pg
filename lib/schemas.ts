export interface User {
  _id?: string
  email: string
  password: string
  name: string
  role: "owner" | "tenant" | "admin"
  phone?: string
  profileImage?: string
  createdAt: Date
  updatedAt: Date
}

export interface Property {
  _id?: string
  ownerId: string
  name: string
  address: string
  city: string
  state: string
  pincode: string
  totalCapacity: number // Changed from totalRooms to totalCapacity (120)
  occupiedRooms: number
  monthlyRevenue: number
  createdAt: Date
  updatedAt: Date
}

export interface Room {
  _id?: string
  propertyId: string
  roomNumber: string
  capacity: number
  rentAmount: number
  isOccupied: boolean
  currentTenantId?: string
  createdAt: Date
  updatedAt: Date
}

export interface Tenant {
  _id?: string
  userId: string
  ownerId: string // Added ownerId for data isolation
  propertyId: string
  roomNumber: string // Added room number
  roomId: string
  checkInDate: Date
  checkOutDate?: Date
  rentAmount: number
  status: "active" | "inactive" | "evicted" | "on-leave" // Added on-leave status
  createdAt: Date
  updatedAt: Date
}

export interface Payment {
  _id?: string
  tenantId: string
  ownerId: string // Added ownerId for data isolation
  propertyId: string
  amount: number
  month: string
  dueDate: Date
  paidDate?: Date
  status: "pending" | "paid" | "overdue"
  paymentMethod?: string
  transactionId?: string
  createdAt: Date
  updatedAt: Date
}

export interface Ticket {
  _id?: string
  propertyId: string
  tenantId: string
  ownerId: string
  title: string
  description: string
  priority: "low" | "medium" | "high"
  status: "open" | "in-progress" | "resolved"
  messages: Array<{
    userId: string
    message: string
    timestamp: Date
  }>
  createdAt: Date
  updatedAt: Date
}

export interface Notification {
  _id?: string
  userId: string
  type: "payment" | "reminder" | "ticket" | "system"
  title: string
  message: string
  read: boolean
  createdAt: Date
}

export interface Invite {
  _id?: string
  ownerId: string
  propertyId: string
  roomId: string
  roomNumber: string // Added room number to invite
  email: string
  token: string
  status: "pending" | "accepted" | "expired"
  createdAt: Date
  expiresAt: Date
  acceptedAt?: Date
}
