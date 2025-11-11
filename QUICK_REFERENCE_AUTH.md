# NestPay Authentication - Quick Reference

## Login Entry Points

### For All Users (Admin, Owner, Tenant)
- **URL:** `https://yourapp.com/auth/login`
- **File:** `app/auth/login/page.tsx`
- **Method:** Same login page for all roles

### From Home Page
- Click "Login" button in navigation bar
- Or click "Sign In" button in hero section

---

## After Login - Automatic Redirect

| User Role | Redirects To | Dashboard |
|-----------|-------------|-----------|
| **Admin** | `/admin/dashboard` | Admin Dashboard |
| **Owner** | `/owner/dashboard` | Owner Dashboard |
| **Tenant** | `/tenant/dashboard` | Tenant Dashboard |

---

## Logout Flow

### Step 1: Click Logout
- Located in sidebar of each dashboard
- Bottom of navigation menu

### Step 2: Confirmation
- Button shows "Logging out..." while processing
- API call to `/api/auth/logout`

### Step 3: Redirect
- Automatically redirected to home page (`/`)
- Authentication cookie cleared
- User session ended

---

## Admin Login Example

\`\`\`
1. Go to: https://yourapp.com/auth/login
2. Enter email: admin@example.com
3. Enter password: admin_password
4. Click "Sign In"
5. System checks MongoDB for user with role: "admin"
6. If valid → Redirected to /admin/dashboard
7. If invalid → Error message shown
\`\`\`

---

## Logout Example

\`\`\`
1. Click "Logout" button in sidebar
2. Button shows "Logging out..."
3. API clears authentication cookie
4. Redirected to home page (/)
5. Trying to access /admin/dashboard now redirects to login
\`\`\`

---

## Protected Routes

### Admin Routes
- `/admin/dashboard` - Admin overview
- `/admin/analytics` - Platform analytics
- `/admin/users` - User management
- `/admin/settings` - System settings

### Owner Routes
- `/owner/dashboard` - Owner overview
- `/owner/properties` - Property management
- `/owner/tenants` - Tenant management
- `/owner/analytics` - Revenue analytics
- `/owner/support` - Support tickets

### Tenant Routes
- `/tenant/dashboard` - Tenant overview
- `/tenant/payments` - Payment tracking
- `/tenant/documents` - Documents
- `/tenant/support` - Support tickets

---

## Troubleshooting

### Issue: Login not working
- Check MongoDB connection (MONGODB_URI env var)
- Verify user exists in `users` collection
- Check password is hashed with bcrypt

### Issue: Wrong dashboard after login
- Check user `role` field in MongoDB
- Ensure role is exactly: "admin", "owner", or "tenant"

### Issue: Logout not working
- Check JWT_SECRET env var is set
- Verify cookie is being set properly
- Check browser allows cookies

### Issue: Can't access dashboard after logout
- This is correct behavior - you should be redirected to login
- Try logging in again

---

## Database Schema

### Users Collection
\`\`\`javascript
{
  _id: ObjectId,
  email: String,           // Unique email
  password: String,        // Bcrypt hashed
  name: String,
  role: String,            // "admin", "owner", or "tenant"
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

---

## API Endpoints

### Login
\`\`\`
POST /api/auth/login
Body: { email: string, password: string }
Response: { success: true, user: { id, email, name, role } }
\`\`\`

### Logout
\`\`\`
POST /api/auth/logout
Response: { success: true }
\`\`\`

### Get Current User
\`\`\`
GET /api/auth/me
Response: { user: { id, email, name, role } }
\`\`\`

---

## Files to Know

| File | What It Does |
|------|-------------|
| `app/auth/login/page.tsx` | Login page UI |
| `app/api/auth/login/route.ts` | Login logic |
| `app/api/auth/logout/route.ts` | Logout logic |
| `middleware.ts` | Route protection |
| `lib/auth.ts` | Token & cookie management |
| `lib/db.ts` | MongoDB connection |
