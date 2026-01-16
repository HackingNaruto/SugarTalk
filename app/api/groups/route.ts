import { connectDB } from "@/lib/mongoose"
import Group from "@/models/Group"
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

    const groups = await Group.find({
      "members.userId": decoded.userId,
    }).populate("members.userId", "username avatar")

    return Response.json(groups)
  } catch (error) {
    return Response.json({ error: "Failed to fetch groups" }, { status: 500 })
  }
}
