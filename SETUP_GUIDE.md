# SugerTalk Setup Guide

Complete local development setup for SugerTalk Premium Platinum Messenger.

## Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/sugertalk.git
cd sugertalk
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env.local
```

Edit \`.env.local\` with your MongoDB connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sugertalk
JWT_SECRET=your-secret-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
sugertalk/
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Landing page
│   ├── globals.css          # Platinum glassmorphism styles
│   ├── login/page.tsx       # Login page
│   ├── register/page.tsx    # Registration page
│   ├── dashboard/page.tsx   # Main chat dashboard
│   ├── groups/page.tsx      # Groups management
│   ├── status/page.tsx      # 24h status updates
│   ├── admin/page.tsx       # Admin dashboard with snoop mode
│   └── api/                 # API routes and server actions
│       ├── auth/            # Authentication endpoints
│       ├── messages/        # Message handling
│       ├── contacts/        # Contact management
│       ├── groups/          # Group operations
│       ├── chat-lock/       # Chat PIN functionality
│       ├── status/          # Status upload
│       └── admin/           # Admin operations
├── components/              # React components
│   ├── ChatWindow.tsx       # Main chat interface
│   ├── ContactsList.tsx     # Contacts sidebar
│   ├── MessageActions.tsx   # Message edit/delete
│   ├── DisappearingMessageOption.tsx
│   └── ChatLockModal.tsx    # PIN lock modal
├── models/                  # Mongoose schemas
│   ├── User.ts              # User schema
│   ├── Message.ts           # Message schema
│   ├── Group.ts             # Group schema
│   ├── GroupMessage.ts      # Group message schema
│   └── Status.ts            # 24h status schema
├── lib/
│   ├── mongoose.ts          # MongoDB connection
│   ├── jwt.ts               # JWT utilities
│   └── utils.ts             # Helper functions
├── .env.example             # Environment template
├── package.json             # Dependencies
├── next.config.mjs          # Next.js config
└── tsconfig.json            # TypeScript config
```

## Feature Guide

### Authentication
- Register with unique @username
- Strict password policy (8+ chars with uppercase, lowercase, number, special char)
- JWT-based session management

### Messaging
- Real-time 1-on-1 messaging
- Edit messages (marked as "Edited")
- Delete messages
- Disappearing messages (24h, 7d, 90d options)
- Media sharing (photos & documents)

### Groups
- Create and manage group chats
- Member roles (Admin, Manager, User)
- Group events with reminders
- Group status updates

### Security
- Chat lock with 4-digit PIN
- Password hashing with bcryptjs
- Secure JWT tokens
- Input validation

### Admin Features
- User management dashboard
- Master password reset
- Snoop Mode (view any conversation)
- User deletion capability
- System health overview

## Database Models

### User
```typescript
{
  username: string        // unique, lowercase
  email: string           // unique
  password: string        // hashed
  pinCode: string         // optional, hashed
  avatar: string          // profile picture URL
  isAdmin: boolean        // admin privileges
  createdAt: Date
  updatedAt: Date
}
```

### Message
```typescript
{
  senderId: ObjectId
  receiverId: ObjectId
  text: string
  mediaUrl: string        // optional
  mediaType: 'image' | 'document' | null
  isEdited: boolean
  editedAt: Date          // optional
  disappearingAfter: number // 24h | 7d | 90d or null
  expiryDate: Date        // auto-delete timestamp
  isDeleted: boolean
  createdAt: Date
}
```

### Group
```typescript
{
  name: string
  createdBy: ObjectId
  members: [{
    userId: ObjectId
    tag: 'Admin' | 'Manager' | 'User'
  }]
  events: [{
    title: string
    description: string
    dateTime: Date
    createdAt: Date
  }]
  avatar: string
  createdAt: Date
}
```

## API Endpoints

### Authentication
- \`POST /api/auth/register\` - Create new account
- \`POST /api/auth/login\` - Login user

### Messages
- \`GET /api/messages/[userId]\` - Get conversation
- \`POST /api/messages/send\` - Send message
- \`PUT /api/messages/edit\` - Edit message
- \`DELETE /api/messages/delete\` - Delete message

### Contacts
- \`GET /api/contacts\` - Get all contacts

### Groups
- \`GET /api/groups\` - Get user's groups
- \`POST /api/groups/create\` - Create group

### Admin
- \`GET /api/admin/users\` - Get all users
- \`DELETE /api/admin/users/[userId]\` - Delete user
- \`POST /api/admin/reset-password\` - Reset user password
- \`GET /api/admin/snoop\` - View conversation

## Styling System

The app uses **Pure Custom CSS** with **Platinum Glassmorphism** theme:

- **Background**: Dark charcoal (#0b0c10)
- **Glass Effect**: \`backdrop-filter: blur(15px); background: rgba(255, 255, 255, 0.05)\`
- **Accents**: Metallic silver gradients
- **Animations**: Shimmer effects and smooth transitions

All styles are in \`app/globals.css\` using CSS variables for easy customization.

## Testing Locally

### 1. Create Test Accounts
1. Visit \`http://localhost:3000/register\`
2. Create multiple accounts with @usernames
3. Use password like: \`Test@12345\`

### 2. Test Messaging
1. Login with first account
2. Open second account in another tab
3. Select contact and send messages
4. Verify message appears in both sessions

### 3. Test Admin Features
1. Set \`isAdmin: true\` in MongoDB for test user
2. Login and access Admin Panel
3. Test user management and snoop mode

## Common Issues

### MongoDB Connection Error
- Verify connection string in .env.local
- Check MongoDB Atlas IP whitelist includes your IP
- Ensure database user has correct permissions

### Authentication Issues
- Clear browser localStorage
- Check JWT_SECRET in .env.local
- Verify token expiration settings

### Styling Not Loading
- Clear browser cache
- Restart dev server
- Check for CSS import errors in console

## Building for Production

```bash
npm run build
npm start
```

This creates an optimized production build ready for deployment.

## Performance Tips

1. **Database Indexing**: Add indexes to frequently queried fields
2. **API Caching**: Implement Redis for session caching
3. **Image Optimization**: Compress uploaded media
4. **Database Pooling**: Use connection pooling for MongoDB
5. **CDN**: Deploy static assets to CDN

---

**SugerTalk** - Premium Messaging Excellence
