# NestPay Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- MongoDB account (Atlas or local)
- Git installed

## Installation Steps

### 1. Clone the Repository
\`\`\`bash
git clone <repository-url>
cd nestpay
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Setup Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB_NAME=nestpay

# JWT Secret (generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Node Environment
NODE_ENV=development
\`\`\`

### 4. Get MongoDB Connection String

#### Option A: MongoDB Atlas (Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project
4. Create a cluster (M0 free tier)
5. Click "Connect" → "Drivers"
6. Copy the connection string
7. Replace `<password>` with your database password

#### Option B: Local MongoDB
\`\`\`bash
# Install MongoDB locally
# macOS
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Connection string
MONGODB_URI=mongodb://localhost:27017
\`\`\`

### 5. Run Development Server
\`\`\`bash
npm run dev
\`\`\`

Visit http://localhost:3000

### 6. Test the Application

#### Create an Owner Account
1. Go to http://localhost:3000
2. Click "Get Started"
3. Select "PG Owner"
4. Fill in details and sign up
5. You'll be redirected to owner dashboard

#### Create a Tenant Account
1. Go to http://localhost:3000
2. Click "Get Started"
3. Select "Tenant"
4. Fill in details and sign up
5. You'll be redirected to tenant dashboard

## API Testing with cURL

### Signup
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/signup \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "owner"
  }'
\`\`\`

### Login
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -c cookies.txt \\
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
\`\`\`

### Get Current User
\`\`\`bash
curl -X GET http://localhost:3000/api/auth/me \\
  -b cookies.txt
\`\`\`

### Create Property
\`\`\`bash
curl -X POST http://localhost:3000/api/properties \\
  -H "Content-Type: application/json" \\
  -b cookies.txt \\
  -d '{
    "name": "Downtown PG",
    "address": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "totalRooms": 10
  }'
\`\`\`

## Troubleshooting

### MongoDB Connection Error
- Check MONGODB_URI is correct
- Verify MongoDB cluster is running
- For Atlas: Check IP whitelist includes your IP
- Check username and password are correct

### Authentication Issues
- Clear browser cookies: DevTools → Application → Cookies → Delete
- Check JWT_SECRET is set
- Verify token is in HTTP-only cookie

### Port Already in Use
\`\`\`bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
\`\`\`

## Next Steps

1. Customize the UI/branding
2. Add payment gateway integration
3. Set up email notifications
4. Deploy to Vercel
5. Configure custom domain

## Support

For issues or questions:
1. Check the documentation files
2. Review API error messages
3. Check browser console for errors
4. Check server logs in terminal
\`\`\`
