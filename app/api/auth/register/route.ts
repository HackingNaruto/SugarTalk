import { connectDB } from "@/lib/mongoose"
import User from "@/models/User"
import { generateToken } from "@/lib/jwt"

export async function POST(req: Request) {
  try {
    await connectDB()

    const { username, email, password } = await req.json()

    // Validate password
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    if (!passwordRegex.test(password)) {
      return Response.json(
        { error: "Password must be 8+ chars with uppercase, lowercase, number, and special character" },
        { status: 400 },
      )
    }

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] })
    if (existingUser) {
      return Response.json({ error: "Username or email already exists" }, { status: 400 })
    }

    // Create user
    const user = new User({ username, email, password })
    await user.save()

    const token = generateToken(user._id.toString())

    return Response.json({ token, userId: user._id }, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Registration failed" }, { status: 500 })
  }
}
