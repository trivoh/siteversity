import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import bcrypt from "bcryptjs"
import { randomBytes } from "node:crypto"

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase()
    const adminsCollection = db.collection("admins")

    // Check if admin already exists
    const existingAdmin = await adminsCollection.findOne({
      email: "siteversity@gmail.com",
    })

    if (existingAdmin) {
      return NextResponse.json({ error: "Admin account already exists" }, { status: 400 })
    }

    // Generate temporary password
    const tempPassword = randomBytes(8).toString("hex").toUpperCase()
    const hashedPassword = await bcrypt.hash(tempPassword, 12)

    // Create admin account
    const adminData = {
      email: "siteversity@gmail.com",
      name: "Site Administrator",
      password: hashedPassword,
      role: "admin",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastLogin: null,
      passwordChangedAt: new Date(),
    }

    const result = await adminsCollection.insertOne(adminData)

    if (!result.insertedId) {
      throw new Error("Failed to create admin account")
    }

    return NextResponse.json({
      success: true,
      message: "Admin account created successfully",
      tempPassword,
      email: "siteversity@gmail.com",
    })
  } catch (error) {
    console.error("Init admin error:", error)
    return NextResponse.json({ error: "Failed to initialize admin account" }, { status: 500 })
  }
}
