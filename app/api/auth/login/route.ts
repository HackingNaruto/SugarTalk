import { connectDB } from "@/lib/mongoose"
import User from "@/models/User"
import { generateToken } from "@/lib/jwt"

export async function POST(req: Request) {
  try {
    await connectDB()

    const { email, password } = await req.json()

    const user = await User.findOne({ email })
    if (!user) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 })
    }

    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 })
    }

    const token = generateToken(user._id.toString())

    return Response.json({ token, userId: user._id }, { status: 200 })
  } catch (error) {
    return Response.json({ error: "Login failed" }, { status: 500 })
  }
}
