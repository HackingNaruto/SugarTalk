import { connectDB } from "@/lib/mongoose"
import Group from "@/models/Group"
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

    const { name } = await req.json()

    const group = new Group({
      name,
      createdBy: decoded.userId,
      members: [{ userId: decoded.userId, tag: "Admin" }],
    })

    await group.save()

    return Response.json(group, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to create group" }, { status: 500 })
  }
}
