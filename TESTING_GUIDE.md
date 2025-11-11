# NestPay Testing Guide

## Quick Test Checklist

### 1. Authentication Testing

#### Signup Flow
- [ ] Go to `/auth/signup`
- [ ] Select "Owner" role
- [ ] Fill in email, password, name, phone
- [ ] Click "Sign Up"
- [ ] Should redirect to `/owner/dashboard`
- [ ] Verify user created in MongoDB

#### Login Flow
- [ ] Go to `/auth/login`
- [ ] Enter valid credentials
- [ ] Click "Sign In"
- [ ] Should redirect to correct dashboard based on role
- [ ] Verify JWT token in cookies

#### Logout Flow
- [ ] Click logout button
- [ ] Should redirect to home page
- [ ] Verify cookie cleared

### 2. Role-Based Access Testing

#### Owner Access
- [ ] Login as owner
- [ ] Can access `/owner/dashboard` ✓
- [ ] Can access `/owner/properties` ✓
- [ ] Can access `/owner/tenants` ✓
- [ ] Cannot access `/tenant/dashboard` (redirects to login)
- [ ] Cannot access `/admin/dashboard` (redirects to login)

#### Tenant Access
- [ ] Login as tenant
- [ ] Can access `/tenant/dashboard` ✓
- [ ] Can access `/tenant/payments` ✓
- [ ] Cannot access `/owner/dashboard` (redirects to login)
- [ ] Cannot access `/admin/dashboard` (redirects to login)

#### Admin Access
- [ ] Login as admin
- [ ] Can access `/admin/dashboard` ✓
- [ ] Can access `/admin/analytics` ✓
- [ ] Can access `/admin/users` ✓
- [ ] Cannot access `/owner/dashboard` (redirects to login)
- [ ] Cannot access `/tenant/dashboard` (redirects to login)

### 3. Dashboard Data Testing

#### Owner Dashboard
- [ ] Displays total properties count
- [ ] Displays active tenants count
- [ ] Displays monthly revenue
- [ ] Displays pending payments
- [ ] Shows recent activity
- [ ] Quick action buttons work

#### Tenant Dashboard
- [ ] Displays current rent due
- [ ] Shows due date with countdown
- [ ] Displays payment history
- [ ] Shows accommodation details
- [ ] Pay Now button navigates to payments page

#### Admin Dashboard
- [ ] Displays total revenue
- [ ] Shows active users count
- [ ] Shows properties count
- [ ] Displays growth rate
- [ ] Shows recent activity
- [ ] System status shows all green

### 4. API Testing

#### Authentication APIs
\`\`\`bash
# Signup
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test@123",
    "name": "Test User",
    "phone": "9876543210",
    "role": "owner"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test@123"
  }'

# Get Current User
curl -X GET http://localhost:3000/api/auth/me \
  -H "Cookie: auth-token=YOUR_JWT_TOKEN"
\`\`\`

#### Properties API
\`\`\`bash
# Get Properties
curl -X GET http://localhost:3000/api/properties \
  -H "Cookie: auth-token=YOUR_JWT_TOKEN"

# Create Property
curl -X POST http://localhost:3000/api/properties \
  -H "Content-Type: application/json" \
  -H "Cookie: auth-token=YOUR_JWT_TOKEN" \
  -d '{
    "name": "Downtown PG",
    "address": "123 Main St",
    "totalRooms": 10,
    "monthlyRevenue": 50000
  }'
\`\`\`

### 5. Database Verification

#### Check Users Collection
\`\`\`javascript
db.users.find({})
// Should show all created users with hashed passwords
\`\`\`

#### Check Properties Collection
\`\`\`javascript
db.properties.find({})
// Should show properties created by owners
\`\`\`

#### Check Payments Collection
\`\`\`javascript
db.payments.find({})
// Should show payment records
\`\`\`

### 6. Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Login fails | Check MongoDB connection, verify user exists |
| Wrong dashboard | Clear cookies, check user role in DB |
| Routes not protected | Verify middleware.ts exists, check JWT_SECRET |
| API returns 401 | Verify JWT token in cookie, check token expiration |
| Data not loading | Check API endpoint, verify MongoDB query |

### 7. Performance Testing

- [ ] Dashboard loads in < 2 seconds
- [ ] API responses < 500ms
- [ ] No console errors
- [ ] No memory leaks
- [ ] Smooth transitions between pages

### 8. Security Testing

- [ ] Passwords are hashed in database
- [ ] JWT tokens are HTTP-only
- [ ] CORS headers are set correctly
- [ ] Input validation working
- [ ] SQL injection not possible (using MongoDB)
- [ ] XSS protection in place

---

## Test Data Creation Script

Run this in MongoDB to create test data:

\`\`\`javascript
// Create test users
db.users.insertMany([
  {
    email: "owner1@test.com",
    password: "$2a$10$...", // bcrypt hash of "Owner@123"
    name: "Amit Sharma",
    phone: "9876543210",
    role: "owner",
    createdAt: new Date()
  },
  {
    email: "tenant1@test.com",
    password: "$2a$10$...", // bcrypt hash of "Tenant@123"
    name: "Raj Kumar",
    phone: "9876543211",
    role: "tenant",
    createdAt: new Date()
  },
  {
    email: "admin@test.com",
    password: "$2a$10$...", // bcrypt hash of "Admin@123"
    name: "Admin User",
    phone: "9876543212",
    role: "admin",
    createdAt: new Date()
  }
])

// Create test properties
db.properties.insertMany([
  {
    ownerId: ObjectId("..."), // owner1's ID
    name: "Downtown PG",
    address: "123 Main Street",
    totalRooms: 10,
    occupiedRooms: 8,
    monthlyRevenue: 50000,
    createdAt: new Date()
  }
])
\`\`\`

---

## Deployment Checklist

Before deploying to production:

- [ ] All environment variables set
- [ ] MongoDB Atlas cluster created
- [ ] JWT_SECRET is strong and secure
- [ ] CORS configured for production domain
- [ ] Email service configured
- [ ] Payment gateway configured
- [ ] SSL certificate installed
- [ ] Database backups configured
- [ ] Error logging configured
- [ ] Rate limiting configured
