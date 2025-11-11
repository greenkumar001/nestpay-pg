# NestPay Integration Guide - Where Backend Connects

## Complete System Architecture

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (React/Next.js)                  │
├─────────────────────────────────────────────────────────────────┤
│  Landing Page → Auth Pages → Role-Based Dashboards              │
│  (page.tsx)    (login/signup)  (owner/tenant/admin)             │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTP Requests
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API Routes (Next.js)                          │
├─────────────────────────────────────────────────────────────────┤
│  /api/auth/*          → Authentication & JWT                    │
│  /api/properties/*    → Property Management                     │
│  /api/rooms/*         → Room Management                         │
│  /api/tenants/*       → Tenant Management                       │
│  /api/payments/*      → Payment Processing                      │
│  /api/tickets/*       → Support Tickets                         │
│  /api/notifications/* → Notifications                           │
│  /api/owner/*         → Owner Analytics                         │
│  /api/admin/*         → Admin Analytics                         │
└────────────────────────┬────────────────────────────────────────┘
                         │ Database Operations
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    MongoDB Database                              │
├─────────────────────────────────────────────────────────────────┤
│  Collections:                                                    │
│  • users          → User accounts & authentication              │
│  • properties     → PG properties                               │
│  • rooms          → Individual rooms                            │
│  • tenants        → Tenant assignments                          │
│  • payments       → Payment records                             │
│  • tickets        → Support tickets                             │
│  • notifications  → User notifications                          │
└─────────────────────────────────────────────────────────────────┘
\`\`\`

## Data Flow Examples

### 1. User Registration Flow

\`\`\`
User fills signup form
        ↓
POST /api/auth/signup
        ↓
Validate input (email, password, role)
        ↓
Hash password with bcryptjs
        ↓
Insert user document in MongoDB
        ↓
Generate JWT token
        ↓
Set HTTP-only cookie
        ↓
Redirect to dashboard
\`\`\`

### 2. Property Creation Flow

\`\`\`
Owner clicks "Add Property"
        ↓
Fills property form
        ↓
POST /api/properties
        ↓
Verify user is authenticated (middleware)
        ↓
Verify user role is "owner"
        ↓
Validate property data
        ↓
Insert property in MongoDB
        ↓
Return property ID
        ↓
Update UI with new property
\`\`\`

### 3. Payment Processing Flow

\`\`\`
Tenant views pending payments
        ↓
GET /api/payments/pending
        ↓
Query MongoDB for pending payments
        ↓
Display payment options (UPI, Card, etc.)
        ↓
Tenant selects payment method
        ↓
POST /api/payments
        ↓
Update payment status to "paid"
        ↓
Create notification for owner
        ↓
Return success response
        ↓
Show confirmation to tenant
\`\`\`

### 4. Support Ticket Flow

\`\`\`
Tenant creates support ticket
        ↓
POST /api/tickets
        ↓
Validate ticket data
        ↓
Insert ticket in MongoDB
        ↓
Create notification for owner
        ↓
Return ticket ID
        ↓
Owner receives notification
        ↓
Owner views ticket details
        ↓
GET /api/tickets
        ↓
Owner adds message
        ↓
POST /api/tickets/[id]/messages
        ↓
Update ticket in MongoDB
        ↓
Tenant receives notification
\`\`\`

## Frontend-Backend Connection Points

### Authentication Pages
\`\`\`
app/auth/login/page.tsx
├── Calls: POST /api/auth/login
├── Sets: auth-token cookie
└── Redirects: Based on user.role

app/auth/signup/page.tsx
├── Calls: POST /api/auth/signup
├── Sets: auth-token cookie
└── Redirects: Based on role (owner/tenant)
\`\`\`

### Owner Dashboard
\`\`\`
app/owner/dashboard/page.tsx
├── Calls: GET /api/properties
├── Calls: GET /api/tenants
├── Calls: GET /api/payments
└── Displays: Stats, activity, quick actions

app/owner/properties/page.tsx
├── Calls: GET /api/properties
├── Calls: POST /api/properties (create)
├── Calls: PUT /api/properties/[id] (update)
└── Calls: DELETE /api/properties/[id] (delete)

app/owner/analytics/page.tsx
├── Calls: GET /api/owner/analytics
└── Displays: Revenue trends, occupancy rates
\`\`\`

### Tenant Dashboard
\`\`\`
app/tenant/dashboard/page.tsx
├── Calls: GET /api/auth/me
├── Calls: GET /api/payments/pending
└── Displays: Rent due, payment status

app/tenant/payments/page.tsx
├── Calls: GET /api/payments/pending
├── Calls: GET /api/payments/history
├── Calls: POST /api/payments (process)
└── Displays: Payment options, history

app/tenant/support/page.tsx
├── Calls: GET /api/tickets
├── Calls: POST /api/tickets (create)
├── Calls: POST /api/tickets/[id]/messages
└── Displays: Ticket list, messaging
\`\`\`

### Admin Dashboard
\`\`\`
app/admin/dashboard/page.tsx
├── Calls: GET /api/admin/analytics
└── Displays: Platform overview

app/admin/users/page.tsx
├── Calls: GET /api/admin/users
└── Displays: User management

app/admin/analytics/page.tsx
├── Calls: GET /api/admin/analytics
└── Displays: Revenue, user growth, payment status
\`\`\`

## Middleware Protection

\`\`\`
middleware.ts
├── Checks: auth-token cookie
├── Verifies: JWT token validity
├── Protects: /owner/*, /tenant/*, /admin/*, /dashboard/*
└── Redirects: To /auth/login if unauthorized
\`\`\`

## Database Schema Relationships

\`\`\`
users (1) ──────────────────────── (many) properties
  │                                    │
  │                                    │ (1)
  │                                    │
  │                                    └─── (many) rooms
  │                                    │
  │                                    └─── (many) payments
  │                                    │
  │                                    └─── (many) tickets
  │
  ├─ (1) ─────────────────────────── (many) tenants
  │                                    │
  │                                    └─── (many) payments
  │                                    │
  │                                    └─── (many) tickets
  │
  └─ (1) ─────────────────────────── (many) notifications
\`\`\`

## API Endpoint Summary

### Authentication
| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | /api/auth/signup | No | Register new user |
| POST | /api/auth/login | No | Login user |
| POST | /api/auth/logout | Yes | Logout user |
| GET | /api/auth/me | Yes | Get current user |

### Properties
| Method | Endpoint | Auth | Role | Purpose |
|--------|----------|------|------|---------|
| GET | /api/properties | Yes | Owner | Get all properties |
| POST | /api/properties | Yes | Owner | Create property |
| GET | /api/properties/[id] | Yes | Owner | Get property details |
| PUT | /api/properties/[id] | Yes | Owner | Update property |
| DELETE | /api/properties/[id] | Yes | Owner | Delete property |

### Rooms
| Method | Endpoint | Auth | Role | Purpose |
|--------|----------|------|------|---------|
| GET | /api/rooms | Yes | Owner | Get property rooms |
| POST | /api/rooms | Yes | Owner | Create room |

### Tenants
| Method | Endpoint | Auth | Role | Purpose |
|--------|----------|------|------|---------|
| GET | /api/tenants | Yes | Owner | Get all tenants |
| POST | /api/tenants | Yes | Owner | Add tenant |

### Payments
| Method | Endpoint | Auth | Role | Purpose |
|--------|----------|------|------|---------|
| GET | /api/payments/pending | Yes | Tenant | Get pending payments |
| GET | /api/payments/history | Yes | Tenant | Get payment history |
| POST | /api/payments | Yes | Tenant | Process payment |

### Tickets
| Method | Endpoint | Auth | Role | Purpose |
|--------|----------|------|------|---------|
| GET | /api/tickets | Yes | Owner/Tenant | Get tickets |
| POST | /api/tickets | Yes | Tenant | Create ticket |
| POST | /api/tickets/[id]/messages | Yes | Owner/Tenant | Add message |
| PUT | /api/tickets/[id]/status | Yes | Owner | Update status |

### Notifications
| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | /api/notifications | Yes | Get notifications |
| POST | /api/notifications | Yes | Mark as read |

### Admin
| Method | Endpoint | Auth | Role | Purpose |
|--------|----------|------|------|---------|
| GET | /api/admin/users | Yes | Admin | Get all users |
| GET | /api/admin/analytics | Yes | Admin | Get platform analytics |

## Environment Variables Reference

\`\`\`env
# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB_NAME=nestpay

# Authentication
JWT_SECRET=your-secret-key-here

# Environment
NODE_ENV=development

# Optional: Payment Gateway (future)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...

# Optional: Email Service (future)
SENDGRID_API_KEY=SG.xxx

# Optional: SMS Service (future)
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
\`\`\`

## Common Integration Patterns

### 1. Fetching Data in Components
\`\`\`typescript
useEffect(() => {
  const fetchData = async () => {
    const response = await fetch('/api/endpoint')
    const data = await response.json()
    setData(data)
  }
  fetchData()
}, [])
\`\`\`

### 2. Posting Data
\`\`\`typescript
const handleSubmit = async (formData) => {
  const response = await fetch('/api/endpoint', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  })
  const result = await response.json()
}
\`\`\`

### 3. Error Handling
\`\`\`typescript
try {
  const response = await fetch('/api/endpoint')
  if (!response.ok) {
    const error = await response.json()
    console.error(error.error)
  }
} catch (error) {
  console.error('Network error:', error)
}
\`\`\`

## Deployment Considerations

1. **Environment Variables**: Set all env vars in Vercel dashboard
2. **MongoDB**: Use MongoDB Atlas for cloud database
3. **CORS**: Configure if frontend and backend on different domains
4. **Rate Limiting**: Implement to prevent abuse
5. **Error Logging**: Set up error tracking (Sentry, etc.)
6. **Monitoring**: Monitor API performance and uptime
7. **Backups**: Regular MongoDB backups
8. **Security**: Enable HTTPS, set secure cookies, validate inputs
