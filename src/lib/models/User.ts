import type { ObjectId } from "mongodb"

export interface User {
  _id?: ObjectId
  email: string
  name: string
  password?: string
  role: "admin" | "user"
  avatar?: string
  isVerified: boolean
  otp?: string
  otpExpiry?: Date
  favoriteBlogs: string[]
  readingList: string[]
  preferences: {
    newsletter: boolean
    notifications: boolean
    darkMode: boolean
  }
  createdAt: Date
  updatedAt: Date
  lastLogin?: Date
}

export interface UserStats {
  totalUsers: number
  verifiedUsers: number
  adminUsers: number
  recentUsers: User[]
}
