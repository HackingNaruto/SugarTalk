import { connectDB } from "@/lib/mongoose"
import Message from "@/models/Message"
import User from "@/models/User"
import { verifyToken } from "@/lib/jwt"

export async function GET(req: Request) {
  try {
    await connectDB()

    const authHeader = req.headers.get("authorization")
    if (!authHeader?.startsWith("Bearer ")) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = verifyToken(token)

    if (!decoded) {
      return Response.json({ error: "Invalid token" }, { status: 401 })
    }

    const currentUser = await User.findById(decoded.userId)
    if (!currentUser?.isAdmin) {
      return Response.json({ error: "Admin access required" }, { status: 403 })
    }

    const url = new URL(req.url)
    const user1 = url.searchParams.get("user1")
    const user2 = url.searchParams.get("user2")

    const messages = await Message.find({
      $or: [
        { senderId: user1, receiverId: user2 },
        { senderId: user2, receiverId: user1 },
      ],
    }).sort({ createdAt: 1 })

    return Response.json(messages)
  } catch (error) {
    return Response.json({ error: "Failed to snoop" }, { status: 500 })
  }
}
