# NestPay MongoDB Integration Guide

## Environment Variables Setup

Add these to your `.env.local` file:

\`\`\`env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB_NAME=nestpay

# JWT Secret (change this to a secure random string in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Node Environment
NODE_ENV=development
\`\`\`

## Getting MongoDB Connection String

### Option 1: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Click "Connect" and select "Drivers"
5. Copy the connection string
6. Replace `<password>` with your database user password
7. Replace `<username>` with your database user

### Option 2: Local MongoDB
\`\`\`env
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB_NAME=nestpay
\`\`\`

## Database Collections & Indexes

The application uses these collections:

### 1. **users**
\`\`\`javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  name: String,
  role: String ("owner" | "tenant" | "admin"),
  phone: String,
  profileImage: String,
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

**Indexes:**
\`\`\`javascript
db.users.createIndex({ email: 1 }, { unique: true })
\`\`\`

### 2. **properties**
\`\`\`javascript
{
  _id: ObjectId,
  ownerId: ObjectId (ref: users),
  name: String,
  address: String,
  city: String,
  state: String,
  pincode: String,
  totalRooms: Number,
  occupiedRooms: Number,
  monthlyRevenue: Number,
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

**Indexes:**
\`\`\`javascript
db.properties.createIndex({ ownerId: 1 })
\`\`\`

### 3. **rooms**
\`\`\`javascript
{
  _id: ObjectId,
  propertyId: ObjectId (ref: properties),
  roomNumber: String,
  capacity: Number,
  rentAmount: Number,
  isOccupied: Boolean,
  currentTenantId: ObjectId (ref: tenants),
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

**Indexes:**
\`\`\`javascript
db.rooms.createIndex({ propertyId: 1 })
db.rooms.createIndex({ currentTenantId: 1 })
\`\`\`

### 4. **tenants**
\`\`\`javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: users),
  propertyId: ObjectId (ref: properties),
  roomId: ObjectId (ref: rooms),
  checkInDate: Date,
  checkOutDate: Date,
  rentAmount: Number,
  status: String ("active" | "inactive" | "evicted"),
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

**Indexes:**
\`\`\`javascript
db.tenants.createIndex({ userId: 1 })
db.tenants.createIndex({ propertyId: 1 })
db.tenants.createIndex({ roomId: 1 })
\`\`\`

### 5. **payments**
\`\`\`javascript
{
  _id: ObjectId,
  tenantId: ObjectId (ref: tenants),
  propertyId: ObjectId (ref: properties),
  ownerId: ObjectId (ref: users),
  amount: Number,
  month: String,
  dueDate: Date,
  paidDate: Date,
  status: String ("pending" | "paid" | "overdue"),
  paymentMethod: String,
  transactionId: String,
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

**Indexes:**
\`\`\`javascript
db.payments.createIndex({ tenantId: 1 })
db.payments.createIndex({ propertyId: 1 })
db.payments.createIndex({ status: 1 })
\`\`\`

### 6. **tickets**
\`\`\`javascript
{
  _id: ObjectId,
  propertyId: ObjectId (ref: properties),
  tenantId: ObjectId (ref: tenants),
  ownerId: ObjectId (ref: users),
  title: String,
  description: String,
  priority: String ("low" | "medium" | "high"),
  status: String ("open" | "in-progress" | "resolved"),
  messages: [
    {
      userId: ObjectId,
      message: String,
      timestamp: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

**Indexes:**
\`\`\`javascript
db.tickets.createIndex({ propertyId: 1 })
db.tickets.createIndex({ tenantId: 1 })
db.tickets.createIndex({ status: 1 })
\`\`\`

### 7. **notifications**
\`\`\`javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: users),
  type: String ("payment" | "reminder" | "ticket" | "system"),
  title: String,
  message: String,
  read: Boolean,
  createdAt: Date
}
\`\`\`

**Indexes:**
\`\`\`javascript
db.notifications.createIndex({ userId: 1 })
db.notifications.createIndex({ read: 1 })
\`\`\`

## API Routes Overview

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Properties
- `GET /api/properties` - Get all properties for owner
- `POST /api/properties` - Create new property
- `GET /api/properties/[id]` - Get property details
- `PUT /api/properties/[id]` - Update property
- `DELETE /api/properties/[id]` - Delete property

### Tenants
- `GET /api/tenants` - Get all tenants for owner
- `POST /api/tenants` - Add tenant to property
- `GET /api/tenants/[id]` - Get tenant details
- `PUT /api/tenants/[id]` - Update tenant
- `DELETE /api/tenants/[id]` - Remove tenant

### Payments
- `GET /api/payments` - Get all payments
- `POST /api/payments` - Process payment
- `GET /api/payments/[id]` - Get payment details

### Tickets
- `GET /api/tickets` - Get all tickets
- `POST /api/tickets` - Create new ticket
- `PUT /api/tickets/[id]` - Update ticket status
- `POST /api/tickets/[id]/messages` - Add message to ticket

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/[id]` - Mark notification as read

## Testing the Setup

### 1. Test Signup
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "owner"
  }'
\`\`\`

### 2. Test Login
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
\`\`\`

### 3. Test Get Current User
\`\`\`bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Cookie: auth-token=YOUR_TOKEN_HERE"
\`\`\`

## Troubleshooting

### Connection Issues
- Verify MongoDB URI is correct
- Check if MongoDB cluster is running
- Ensure IP whitelist includes your current IP (for MongoDB Atlas)

### Authentication Issues
- Clear browser cookies and try again
- Check JWT_SECRET is set in environment variables
- Verify token is being sent in cookies

### Data Not Showing
- Check if collections exist in MongoDB
- Verify indexes are created
- Check browser console for API errors

## Next Steps

1. Update all dashboard pages to fetch real data from APIs
2. Implement payment gateway integration (Stripe/Razorpay)
3. Add email/SMS notifications
4. Set up admin dashboard with system monitoring
5. Implement role-based access control (RBAC)
