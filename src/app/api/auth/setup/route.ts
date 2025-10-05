import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const { setupKey } = await request.json()

    // Check if setup key matches environment variable
    if (setupKey !== process.env.ADMIN_SETUP_KEY) {
      return NextResponse.json({ error: "Invalid setup key" }, { status: 401 })
    }

    const db = await getDatabase()
    const adminsCollection = db.collection("admins")

    // Check if admin already exists
    const existingAdmin = await adminsCollection.findOne({
      email: "siteversity@gmail.com",
    })

    if (existingAdmin) {
      return NextResponse.json({ error: "Admin already exists" }, { status: 400 })
    }

    // Create default admin
    const hashedPassword = await bcrypt.hash("SiteversityAdmin2024!", 12)

    await adminsCollection.insertOne({
      email: "siteversity@gmail.com",
      name: "Siteversity Admin",
      password: hashedPassword,
      role: "super_admin",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastLogin: null,
      isActive: true,
      permissions: ["manage_blogs", "manage_users", "manage_settings", "view_analytics", "manage_media"],
    })

    return NextResponse.json({
      success: true,
      message: "Admin account created successfully",
      defaultPassword: "SiteversityAdmin2024!",
    })
  } catch (error) {
    console.error("Setup error:", error)
    return NextResponse.json({ error: "Setup failed" }, { status: 500 })
  }
}
