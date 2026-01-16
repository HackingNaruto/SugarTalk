import { connectDB } from "@/lib/mongoose"
import Status from "@/models/Status"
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

    const formData = await req.formData()
    const file = formData.get("file") as File

    if (!file) {
      return Response.json({ error: "No file provided" }, { status: 400 })
    }

    // In production, upload to cloud storage (e.g., AWS S3, Cloudinary)
    // For now, we'll store a placeholder URL
    const contentUrl = `https://via.placeholder.com/400?text=Status`

    const status = new Status({
      userId: decoded.userId,
      contentUrl,
      contentType: "image",
    })

    await status.save()

    return Response.json(status, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to upload status" }, { status: 500 })
  }
}
