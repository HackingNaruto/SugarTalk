import { connectDB } from "@/lib/mongoose"
import Message from "@/models/Message"
import { verifyToken } from "@/lib/jwt"

export async function PUT(req: Request) {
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

    const { messageId, newText } = await req.json()

    const message = await Message.findById(messageId)
    if (!message) {
      return Response.json({ error: "Message not found" }, { status: 404 })
    }

    if (message.senderId.toString() !== decoded.userId) {
      return Response.json({ error: "Unauthorized" }, { status: 403 })
    }

    message.text = newText
    message.isEdited = true
    message.editedAt = new Date()
    await message.save()

    return Response.json(message)
  } catch (error) {
    return Response.json({ error: "Failed to edit message" }, { status: 500 })
  }
}
