import { connectDB } from "@/lib/mongoose"
import User from "@/models/User"
import { verifyToken } from "@/lib/jwt"
import bcrypt from "bcryptjs"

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

    const { pin } = await req.json()

    const user = await User.findById(decoded.userId)
    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 })
    }

    if (!user.pinCode) {
      return Response.json({ error: "No PIN set" }, { status: 400 })
    }

    const isValid = await bcrypt.compare(pin, user.pinCode)

    return Response.json({ valid: isValid })
  } catch (error) {
    return Response.json({ error: "Failed to verify PIN" }, { status: 500 })
  }
}
