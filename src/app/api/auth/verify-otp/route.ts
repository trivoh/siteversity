import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const { email, otp, password, type } = await request.json()

    if (!email || !otp) {
      return NextResponse.json({ error: "Email and OTP are required" }, { status: 400 })
    }

    if (type === "signup" && !password) {
      return NextResponse.json({ error: "Password is required for signup" }, { status: 400 })
    }

    const db = await getDatabase()
    const usersCollection = db.collection("users")

    // Find user with matching OTP
    const user = await usersCollection.findOne({
      email: email.toLowerCase(),
      otp,
      otpExpiry: { $gt: new Date() },
    })

    if (!user) {
      return NextResponse.json({ error: "Invalid or expired OTP" }, { status: 400 })
    }

    const updateData: any = {
      isVerified: true,
      updatedAt: new Date(),
      lastLogin: new Date(),
      $unset: {
        otp: "",
        otpExpiry: "",
      },
    }

    // If signup, hash and save password
    if (type === "signup" && password) {
      const hashedPassword = await bcrypt.hash(password, 12)
      updateData.password = hashedPassword
    }

    // Update user
    await usersCollection.updateOne({ _id: user._id }, updateData)

    return NextResponse.json({
      success: true,
      message: "OTP verified successfully",
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
        role: user.role,
        isVerified: true,
      },
    })
  } catch (error) {
    console.error("Verify OTP error:", error)
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 })
  }
}
