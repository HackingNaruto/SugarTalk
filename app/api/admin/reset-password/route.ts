import { connectDB } from "@/lib/mongoose"
import User from "@/models/User"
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

    const currentUser = await User.findById(decoded.userId)
    if (!currentUser?.isAdmin) {
      return Response.json({ error: "Admin access required" }, { status: 403 })
    }

    const { userId } = await req.json()

    const user = await User.findById(userId)
    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 })
    }

    user.password = "12345"
    await user.save()

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error: "Failed to reset password" }, { status: 500 })
  }
}
