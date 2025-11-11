# NestPay Authentication Flow Guide

## Overview
NestPay uses a unified login system where all users (Admin, Owner, Tenant) login through the same page. The system automatically redirects users to their respective dashboards based on their role stored in MongoDB.

---

## Login Flow

### Entry Point
**URL:** `/auth/login`

All users (Admin, Owner, Tenant) use the same login page located at:
- **File:** `app/auth/login/page.tsx`
- **Access:** Available from home page or directly via `/auth/login`

### How Admin Logs In
1. Admin navigates to `/auth/login` (same as Owner/Tenant)
2. Enters email and password
3. System validates credentials against MongoDB `users` collection
4. If credentials match and `role: "admin"`, user is redirected to `/admin/dashboard`

### Login Process (Step-by-Step)

\`\`\`
User enters email/password
        ↓
POST /api/auth/login
        ↓
MongoDB: Find user by email
        ↓
Verify password with bcrypt
        ↓
Create JWT token
        ↓
Set HTTP-only cookie
        ↓
Check user.role from database
        ↓
Redirect based on role:
  - role: "admin" → /admin/dashboard
  - role: "owner" → /owner/dashboard
  - role: "tenant" → /tenant/dashboard
\`\`\`

### Login API Route
**File:** `app/api/auth/login/route.ts`

\`\`\`typescript
// Validates email/password against MongoDB
// Returns user object with role
// Creates JWT token and sets cookie
// Redirects frontend based on role
\`\`\`

---

## Logout Flow

### Logout Button Location
Logout buttons are available in all three dashboards:
- **Owner Dashboard:** Sidebar bottom (file: `app/owner/layout.tsx`)
- **Tenant Dashboard:** Sidebar bottom (file: `app/tenant/layout.tsx`)
- **Admin Dashboard:** Sidebar bottom (file: `app/admin/layout.tsx`)

### Logout Process (Step-by-Step)

\`\`\`
User clicks "Logout" button
        ↓
handleLogout() function triggered
        ↓
POST /api/auth/logout
        ↓
Clear authentication cookie
        ↓
Return success response
        ↓
Frontend redirects to home page (/)
\`\`\`

### Logout API Route
**File:** `app/api/auth/logout/route.ts`

\`\`\`typescript
// Clears HTTP-only authentication cookie
// Returns success response
// Frontend handles redirect to home page
\`\`\`

### Logout Handler Code
All three layouts use the same logout handler:

\`\`\`typescript
const handleLogout = async () => {
  setIsLoggingOut(true)
  try {
    const response = await fetch("/api/auth/logout", {
      method: "POST",
    })
    if (response.ok) {
      router.push("/")  // Redirect to home page
    }
  } catch (error) {
    console.error("[v0] Logout error:", error)
  } finally {
    setIsLoggingOut(false)
  }
}
\`\`\`

---

## Role-Based Access Control

### User Roles in MongoDB
Each user document in the `users` collection has a `role` field:

\`\`\`javascript
{
  _id: ObjectId,
  email: "admin@nestpay.com",
  password: "hashed_password",
  name: "Admin User",
  role: "admin",  // Can be: "admin", "owner", or "tenant"
  createdAt: Date
}
\`\`\`

### Protected Routes
**File:** `middleware.ts`

The middleware protects all routes:
- `/owner/*` - Only accessible to users with `role: "owner"`
- `/tenant/*` - Only accessible to users with `role: "tenant"`
- `/admin/*` - Only accessible to users with `role: "admin"`
- `/auth/*` - Accessible to all (public)
- `/` - Accessible to all (public)

If a user tries to access a route they don't have permission for, they're redirected to login.

---

## Testing the Authentication System

### Test Admin Login
1. Create an admin user in MongoDB:
   \`\`\`javascript
   db.users.insertOne({
     email: "admin@example.com",
     password: "hashed_password",  // Use bcrypt to hash
     name: "Admin User",
     role: "admin"
   })
   \`\`\`

2. Go to `/auth/login`
3. Enter admin email and password
4. Should redirect to `/admin/dashboard`

### Test Owner Login
1. Create an owner user in MongoDB with `role: "owner"`
2. Go to `/auth/login`
3. Enter owner email and password
4. Should redirect to `/owner/dashboard`

### Test Tenant Login
1. Create a tenant user in MongoDB with `role: "tenant"`
2. Go to `/auth/login`
3. Enter tenant email and password
4. Should redirect to `/tenant/dashboard`

### Test Logout
1. Login as any user
2. Click "Logout" button in sidebar
3. Should redirect to home page (`/`)
4. Trying to access dashboard should redirect to login

---

## Key Files

| File | Purpose |
|------|---------|
| `app/auth/login/page.tsx` | Login page (unified for all roles) |
| `app/api/auth/login/route.ts` | Login API endpoint |
| `app/api/auth/logout/route.ts` | Logout API endpoint |
| `app/owner/layout.tsx` | Owner dashboard layout with logout |
| `app/tenant/layout.tsx` | Tenant dashboard layout with logout |
| `app/admin/layout.tsx` | Admin dashboard layout with logout |
| `middleware.ts` | Route protection and role-based access |
| `lib/auth.ts` | JWT token creation and cookie management |
| `lib/db.ts` | MongoDB connection |

---

## Security Features

1. **Password Hashing:** Passwords are hashed with bcrypt before storage
2. **JWT Tokens:** Secure token-based authentication
3. **HTTP-Only Cookies:** Tokens stored in HTTP-only cookies (CSRF protection)
4. **Route Protection:** Middleware validates user role for protected routes
5. **Role-Based Access:** Each role can only access their specific dashboard

---

## Environment Variables Required

\`\`\`
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
\`\`\`

These should be added to your Vercel project environment variables.
