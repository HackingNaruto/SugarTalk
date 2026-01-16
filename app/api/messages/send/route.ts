import { connectDB } from "@/lib/mongoose"
import Message from "@/models/Message"
import { verifyToken } from "@/lib/jwt"

export async function POST(req: Request) {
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

    const { receiverId, text, disappearingAfter } = await req.json()

    const message = new Message({
      senderId: decoded.userId,
      receiverId,
      text,
      disappearingAfter,
      ...(disappearingAfter && { expiryDate: new Date(Date.now() + disappearingAfter) }),
    })

    await message.save()

    return Response.json(message, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to send message" }, { status: 500 })
  }
}
