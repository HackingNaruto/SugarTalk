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

    if (!pin || !/^\d{4}$/.test(pin)) {
      return Response.json({ error: "PIN must be 4 digits" }, { status: 400 })
    }

    const user = await User.findById(decoded.userId)
    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 })
    }

    const salt = await bcrypt.genSalt(10)
    user.pinCode = await bcrypt.hash(pin, salt)
    await user.save()

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error: "Failed to set PIN" }, { status: 500 })
  }
}
