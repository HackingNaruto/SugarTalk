# SugerTalk - Premium Platinum Messenger

A luxury messaging application built with Next.js and MongoDB, featuring premium glassmorphism design and advanced messaging capabilities.

## Features

### Core Messaging
- **1-on-1 Messaging**: Direct private conversations
- **Message Editing**: Edit sent messages (marked as "Edited")
- **Disappearing Messages**: Auto-delete after 24h, 7d, or 90d
- **Media Sharing**: Upload photos and documents
- **Message Read Status**: See when messages are delivered

### Groups & Communities
- **Group Chats**: Create and manage group conversations
- **Member Roles**: Admin, Manager, User roles
- **Event Reminders**: Create group events with notifications
- **Group Status**: Shared platinum banner for announcements

### User Features
- **Username Privacy**: Register with unique @usernames
- **24h Status**: Auto-deleting photo updates
- **Chat Lock**: Secure chats with 4-digit PIN
- **Strong Password Policy**: 8+ chars with uppercase, lowercase, number, special char

### Premium Admin Panel
- **User Management**: View all users and system health
- **Master Reset**: Reset any user password to "12345"
- **Snoop Mode**: View complete conversation history between any two users
- **User Deletion**: Permanently remove user accounts

## Tech Stack

- **Frontend/Backend**: Next.js 16 (App Router)
- **Database**: MongoDB Atlas with Mongoose
- **Authentication**: JWT-based
- **Styling**: Pure Custom CSS (Platinum Glassmorphism)
- **Icons**: Font Awesome 6.4

## Installation

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Git

### Setup Steps

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Environment Variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your MongoDB URI and JWT secret:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sugertalk
   JWT_SECRET=your_jwt_secret_key_change_this
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Deployment to Vercel

### Step 1: Prepare Repository
```bash
git init
git add .
git commit -m "Initial SugerTalk commit"
git push origin main
```

### Step 2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure project settings

### Step 3: Add Environment Variables
In Vercel dashboard:
1. Go to Settings > Environment Variables
2. Add:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Your JWT secret key
   - `NEXT_PUBLIC_APP_URL`: Your Vercel deployment URL

### Step 4: Deploy
- Click "Deploy"
- Wait for build to complete
- Your app is now live!

## MongoDB Setup

1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user and get connection string
3. Use connection string in `MONGODB_URI`
4. Collections are auto-created by Mongoose schemas

## API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Messages
- `GET /api/messages/[userId]` - Get conversation history
- `POST /api/messages/send` - Send message

### Groups
- `GET /api/groups` - Get user's groups
- `POST /api/groups/create` - Create new group

### Admin
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/[userId]` - Delete user
- `POST /api/admin/reset-password` - Reset user password
- `GET /api/admin/snoop` - View user conversation

## Security Features

✅ Password hashing with bcryptjs
✅ JWT-based authentication
✅ HTTP-only cookie support
✅ Input validation
✅ MongoDB injection prevention
✅ CORS-ready

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

## License

MIT License - Use freely for personal and commercial projects

## Support

For issues or questions, contact support@sugertalk.app

---

**SugerTalk** - Experience Premium Messaging Excellence
