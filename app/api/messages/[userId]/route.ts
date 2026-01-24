import { connectDB } from "@/lib/mongoose"
import Message from "@/models/Message"
import { verifyToken } from "@/lib/jwt"
import { NextResponse } from "next/server"

export async function GET(req: Request, { params }: { params: Promise<{ userId: string }> }) {
  try {
    await connectDB()

    const authHeader = req.headers.get("authorization")
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = verifyToken(token)

    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    // Await params in Next.js 15
    const { userId } = await params;

    const messages = await Message.find({
      $or: [
        { senderId: decoded.userId, receiverId: userId },
        { senderId: userId, receiverId: decoded.userId },
      ],
    }).sort({ createdAt: 1 })

    return NextResponse.json(messages)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 })
  }
}
