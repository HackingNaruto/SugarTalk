import { connectDB } from "@/lib/mongoose"
import Message from "@/models/Message"
import { verifyToken } from "@/lib/jwt"

export async function GET(req: Request, { params }: { params: { userId: string } }) {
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

    const messages = await Message.find({
      $or: [
        { senderId: decoded.userId, receiverId: params.userId },
        { senderId: params.userId, receiverId: decoded.userId },
      ],
    }).sort({ createdAt: 1 })

    return Response.json(messages)
  } catch (error) {
    return Response.json({ error: "Failed to fetch messages" }, { status: 500 })
  }
}
