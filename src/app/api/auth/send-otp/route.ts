import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { sendOTPEmail } from "@/lib/resend"

export async function POST(request: NextRequest) {
  try {
    const { email, name, type } = await request.json()

    if (!email || !name) {
      return NextResponse.json({ error: "Email and name are required" }, { status: 400 })
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes

    const db = await getDatabase()
    const usersCollection = db.collection("users")

    if (type === "signup") {
      // Check if user already exists
      const existingUser = await usersCollection.findOne({ email: email.toLowerCase() })
      if (existingUser && existingUser.isVerified) {
        return NextResponse.json({ error: "User already exists" }, { status: 400 })
      }

      // Create or update user with OTP
      await usersCollection.updateOne(
        { email: email.toLowerCase() },
        {
          $set: {
            email: email.toLowerCase(),
            name,
            otp,
            otpExpiry,
            isVerified: false,
            role: email.toLowerCase() === "siteversity@gmail.com" ? "admin" : "user",
            favoriteBlogs: [],
            readingList: [],
            preferences: {
              newsletter: true,
              notifications: true,
              darkMode: false,
            },
            updatedAt: new Date(),
          },
          $setOnInsert: {
            createdAt: new Date(),
          },
        },
        { upsert: true },
      )
    } else {
      // Login - check if user exists
      const user = await usersCollection.findOne({ email: email.toLowerCase() })
      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 })
      }

      // Update OTP for login
      await usersCollection.updateOne(
        { email: email.toLowerCase() },
        {
          $set: {
            otp,
            otpExpiry,
            updatedAt: new Date(),
          },
        },
      )
    }

    // Send OTP email
    const emailResult = await sendOTPEmail(email, otp, name)

    if (!emailResult.success) {
      return NextResponse.json({ error: "Failed to send OTP email" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: "OTP sent successfully",
    })
  } catch (error) {
    console.error("Send OTP error:", error)
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 })
  }
}
