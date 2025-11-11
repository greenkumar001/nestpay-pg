# NestPay Backend Architecture

## System Overview

NestPay uses a modern Next.js backend with MongoDB for data persistence. The architecture follows these principles:

- **API-First Design**: All data operations go through REST APIs
- **Authentication**: JWT-based authentication with HTTP-only cookies
- **Authorization**: Role-based access control (Owner, Tenant, Admin)
- **Data Validation**: Input validation on all endpoints
- **Error Handling**: Consistent error responses across all APIs

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: MongoDB
- **Authentication**: JWT + bcryptjs
- **Runtime**: Node.js

## Folder Structure

\`\`\`
app/
├── api/
│   ├── auth/
│   │   ├── signup/route.ts
│   │   ├── login/route.ts
│   │   ├── logout/route.ts
│   │   └── me/route.ts
│   ├── properties/route.ts
│   ├── rooms/route.ts
│   ├── tenants/route.ts
│   ├── payments/
│   │   ├── route.ts
│   │   ├── pending/route.ts
│   │   └── history/route.ts
│   ├── tickets/
│   │   ├── route.ts
│   │   ├── [id]/
│   │   │   ├── messages/route.ts
│   │   │   └── status/route.ts
│   ├── notifications/route.ts
│   ├── owner/
│   │   └── analytics/route.ts
│   └── admin/
│       ├── users/route.ts
│       └── analytics/route.ts
├── auth/
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   └── signup/loading.tsx
├── owner/
│   ├── layout.tsx
│   ├── dashboard/page.tsx
│   ├── properties/page.tsx
│   ├── tenants/page.tsx
│   ├── analytics/page.tsx
│   └── support/page.tsx
├── tenant/
│   ├── layout.tsx
│   ├── dashboard/page.tsx
│   ├── payments/page.tsx
│   ├── documents/page.tsx
│   └── support/page.tsx
├── admin/
│   ├── layout.tsx
│   ├── dashboard/page.tsx
│   ├── analytics/page.tsx
│   ├── users/page.tsx
│   └── settings/page.tsx
├── layout.tsx
├── page.tsx
└── globals.css

lib/
├── db.ts (MongoDB connection)
├── auth.ts (JWT & authentication)
└── schemas.ts (TypeScript interfaces)

middleware.ts (Route protection)
\`\`\`

## Authentication Flow

### Signup
1. User submits email, password, name, and role
2. Password is hashed using bcryptjs
3. User document is created in MongoDB
4. JWT token is generated
5. Token is set as HTTP-only cookie
6. User is redirected to their dashboard

### Login
1. User submits email and password
2. User document is fetched from MongoDB
3. Password is verified using bcryptjs
4. JWT token is generated
5. Token is set as HTTP-only cookie
6. User is redirected to their dashboard based on role

### Protected Routes
1. Middleware checks for auth-token cookie
2. Token is verified using JWT
3. If invalid/missing, user is redirected to login
4. If valid, request proceeds with user context

## API Response Format

### Success Response
\`\`\`json
{
  "success": true,
  "data": { ... }
}
\`\`\`

### Error Response
\`\`\`json
{
  "error": "Error message",
  "status": 400
}
\`\`\`

## Key Features

### 1. Property Management
- Owners can create and manage multiple properties
- Track room occupancy and revenue per property
- View tenant assignments

### 2. Tenant Management
- Owners can invite tenants to properties
- Track tenant check-in/check-out dates
- Monitor tenant status (active/inactive/evicted)

### 3. Payment Processing
- Tenants can view pending and paid payments
- Process payments through integrated gateway
- Automatic notifications on payment completion
- Payment history tracking

### 4. Support Tickets
- Tenants can create maintenance requests
- Owners can respond and update ticket status
- Real-time messaging between tenant and owner
- Priority-based ticket management

### 5. Notifications
- Real-time notifications for payments, reminders, and tickets
- Mark notifications as read
- Categorized notification types

### 6. Analytics
- Owner dashboard with revenue trends
- Occupancy rate tracking
- Admin platform analytics
- User growth monitoring

## Security Considerations

### Password Security
- Passwords are hashed using bcryptjs with salt rounds of 10
- Never store plain text passwords
- Always compare hashed passwords

### JWT Security
- JWT secret should be strong and unique
- Tokens expire after 7 days
- Tokens are stored in HTTP-only cookies (CSRF protection)
- Tokens are verified on every protected request

### Data Validation
- All inputs are validated before processing
- Email format validation
- Required field validation
- Type checking

### Authorization
- Role-based access control on all endpoints
- Owners can only access their own properties
- Tenants can only access their own data
- Admins have full platform access

## Deployment Checklist

- [ ] Set strong JWT_SECRET in production
- [ ] Configure MongoDB Atlas IP whitelist
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Set secure cookie flags
- [ ] Configure CORS if needed
- [ ] Set up error logging
- [ ] Configure email/SMS notifications
- [ ] Set up payment gateway (Stripe/Razorpay)
- [ ] Create database backups
- [ ] Monitor API performance
- [ ] Set up rate limiting

## Future Enhancements

1. **Payment Gateway Integration**
   - Stripe/Razorpay integration
   - Automated payment reminders
   - Refund handling

2. **Notifications**
   - Email notifications
   - SMS notifications (Twilio)
   - WhatsApp notifications

3. **Advanced Features**
   - Lease agreement generation
   - Document storage
   - Expense tracking
   - Maintenance scheduling

4. **Analytics**
   - Advanced reporting
   - Predictive analytics
   - Occupancy forecasting

5. **Mobile App**
   - React Native mobile app
   - Push notifications
   - Offline support
