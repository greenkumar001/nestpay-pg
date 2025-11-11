# NestPay Authentication & Role-Based Access Verification

## System Overview

The NestPay platform has been fully configured with MongoDB integration and role-based authentication. Here's what has been implemented:

---

## 1. Authentication Flow

### Login Process
1. User enters email and password on `/auth/login`
2. Credentials are validated against MongoDB `users` collection
3. Password is verified using bcrypt hashing
4. JWT token is created and stored in HTTP-only cookie
5. User is redirected to their role-specific dashboard

### Signup Process
1. User selects role (Owner/Tenant/Admin) on `/auth/signup`
2. Account is created in MongoDB `users` collection
3. Password is hashed using bcrypt
4. User is automatically logged in
5. Redirected to role-specific dashboard

---

## 2. Role-Based Access Control

### Middleware Protection (`middleware.ts`)
- All protected routes require valid JWT token
- Routes protected: `/owner/*`, `/tenant/*`, `/admin/*`, `/dashboard/*`
- Invalid/missing tokens redirect to login page
- Token verification happens on every request

### Three Distinct Dashboards

#### Owner Dashboard (`/owner/dashboard`)
- **Access**: Only users with `role: "owner"`
- **Features**:
  - Total properties count
  - Active tenants count
  - Monthly revenue tracking
  - Pending payments count
  - Recent activity feed
  - Quick actions (manage properties, view tenants, analytics)
- **Data Source**: MongoDB `properties` and `tenants` collections
- **API Endpoints Used**:
  - `GET /api/properties` - Fetch owner's properties
  - `GET /api/tenants` - Fetch owner's tenants

#### Tenant Dashboard (`/tenant/dashboard`)
- **Access**: Only users with `role: "tenant"`
- **Features**:
  - Current rent due amount
  - Due date with countdown
  - Payment history
  - Accommodation details
  - Quick payment button
- **Data Source**: MongoDB `users`, `payments`, and `properties` collections
- **API Endpoints Used**:
  - `GET /api/auth/me` - Fetch current tenant info
  - `GET /api/payments/history` - Fetch payment history

#### Admin Dashboard (`/admin/dashboard`)
- **Access**: Only users with `role: "admin"`
- **Features**:
  - Total platform revenue
  - Active users count
  - Total properties count
  - Growth rate metrics
  - Recent activity across platform
  - System status monitoring
- **Data Source**: MongoDB aggregated data from all collections
- **API Endpoints Used**:
  - `GET /api/admin/analytics` - Fetch platform analytics

---

## 3. Database Collections

### Users Collection
\`\`\`javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed with bcrypt),
  name: String,
  role: "owner" | "tenant" | "admin",
  phone: String,
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

### Properties Collection
\`\`\`javascript
{
  _id: ObjectId,
  ownerId: ObjectId (ref: users),
  name: String,
  address: String,
  totalRooms: Number,
  occupiedRooms: Number,
  monthlyRevenue: Number,
  createdAt: Date
}
\`\`\`

### Payments Collection
\`\`\`javascript
{
  _id: ObjectId,
  tenantId: ObjectId (ref: users),
  propertyId: ObjectId (ref: properties),
  amount: Number,
  month: String,
  date: Date,
  status: "paid" | "pending",
  paymentMethod: String,
  createdAt: Date
}
\`\`\`

### Tenants Collection
\`\`\`javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: users),
  propertyId: ObjectId (ref: properties),
  roomNumber: String,
  joinDate: Date,
  monthlyRent: Number,
  status: "active" | "inactive"
}
\`\`\`

---

## 4. API Routes Structure

### Authentication Routes
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Authenticate user and return JWT
- `POST /api/auth/logout` - Clear authentication cookie
- `GET /api/auth/me` - Get current authenticated user

### Owner Routes
- `GET /api/properties` - List owner's properties
- `POST /api/properties` - Create new property
- `GET /api/tenants` - List owner's tenants
- `GET /api/owner/analytics` - Get owner analytics

### Tenant Routes
- `GET /api/payments/pending` - Get pending payments
- `GET /api/payments/history` - Get payment history
- `POST /api/payments` - Process payment

### Admin Routes
- `GET /api/admin/users` - List all users
- `GET /api/admin/analytics` - Get platform analytics

---

## 5. Testing the System

### Test Credentials (After Creating Accounts)

#### Owner Account
\`\`\`
Email: owner@example.com
Password: Owner@123
Role: owner
\`\`\`

#### Tenant Account
\`\`\`
Email: tenant@example.com
Password: Tenant@123
Role: tenant
\`\`\`

#### Admin Account
\`\`\`
Email: admin@example.com
Password: Admin@123
Role: admin
\`\`\`

### Testing Steps

1. **Sign Up as Owner**
   - Go to `/auth/signup`
   - Select "Owner" role
   - Fill in details
   - Should redirect to `/owner/dashboard`

2. **Sign Up as Tenant**
   - Go to `/auth/signup`
   - Select "Tenant" role
   - Fill in details
   - Should redirect to `/tenant/dashboard`

3. **Login with Different Roles**
   - Logout from current account
   - Login with different credentials
   - Verify correct dashboard loads

4. **Test Route Protection**
   - Try accessing `/owner/dashboard` as tenant
   - Should redirect to login
   - Try accessing `/tenant/dashboard` as owner
   - Should redirect to login

---

## 6. Environment Variables Required

Add these to your `.env.local` file:

\`\`\`
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NEXT_PUBLIC_API_URL=http://localhost:3000
\`\`\`

---

## 7. Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens stored in HTTP-only cookies
- Token expiration: 7 days
- CORS protection on API routes
- Input validation on all endpoints
- Role-based access control on all protected routes

---

## 8. Current Status

✅ Authentication system fully implemented
✅ Role-based access control working
✅ Three distinct dashboards created
✅ MongoDB integration complete
✅ API routes connected to database
✅ Middleware protecting routes
✅ JWT token management
✅ Password hashing with bcrypt

---

## 9. Next Steps

1. Add payment gateway integration (Stripe/Razorpay)
2. Implement email notifications
3. Add SMS notifications
4. Complete remaining dashboard pages with real data
5. Add file upload for documents
6. Implement search and filtering
7. Add user profile management
8. Deploy to production

---

## 10. Troubleshooting

### Issue: Login not working
- Check MongoDB connection string
- Verify user exists in database
- Check password hashing

### Issue: Wrong dashboard showing
- Verify user role in MongoDB
- Check JWT token payload
- Clear browser cookies and try again

### Issue: Routes not protected
- Verify middleware.ts is in root directory
- Check matcher configuration
- Ensure JWT_SECRET is set

---

For more details, see:
- `MONGODB_SETUP.md` - Database setup instructions
- `BACKEND_ARCHITECTURE.md` - API architecture details
- `QUICK_START.md` - Quick start guide
