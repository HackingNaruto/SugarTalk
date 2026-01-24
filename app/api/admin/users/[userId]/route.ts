import { connectDB } from "@/lib/mongoose"
import User from "@/models/User"
import { verifyToken } from "@/lib/jwt"
import { NextResponse } from "next/server"

export async function DELETE(req: Request, { params }: { params: Promise<{ userId: string }> }) {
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

    const currentUser = await User.findById(decoded.userId)
    if (!currentUser?.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    // Await params in Next.js 15
    const { userId } = await params;

    await User.findByIdAndDelete(userId)

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 })
  }
}
