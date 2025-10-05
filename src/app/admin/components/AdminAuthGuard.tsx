"use client"

import type React from "react"

import { useSession } from "next-auth/react"
import { useRouter, usePathname } from "next/navigation"
import { useEffect } from "react"
import { motion } from "framer-motion"
import { FaShieldAlt , FaSpinner } from "react-icons/fa"

interface AdminAuthGuardProps {
  children: React.ReactNode
}

export function AdminAuthGuard({ children }: AdminAuthGuardProps) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Skip auth check for auth pages
    if (pathname.startsWith("/admin/auth")) {
      return
    }

    if (status === "loading") {
      return // Still loading
    }

    if (!session) {
      router.push("/admin/auth/signin")
      return
    }

    // Check if user is authorized admin
    if (session.user?.email !== "siteversity@gmail.com") {
      router.push("/admin/auth/signin?error=unauthorized")
      return
    }
  }, [session, status, router, pathname])

  // Show loading for auth pages or when checking auth
  if (pathname.startsWith("/admin/auth")) {
    return <>{children}</>
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-lg rounded-full mb-6 border border-white/20">
            <FaShieldAlt  className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4 font-serif">SITEVERSITY</h2>
          <div className="flex items-center justify-center space-x-2 text-blue-200">
            <FaSpinner className="w-5 h-5 animate-spin" />
            <span>Authenticating...</span>
          </div>
        </motion.div>
      </div>
    )
  }

  if (!session || session.user?.email !== "siteversity@gmail.com") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md mx-auto p-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600 rounded-full mb-6">
            <FaShieldAlt  className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Access Denied</h2>
          <p className="text-red-200 mb-6">You don't have permission to access this administrative area.</p>
          <button
            onClick={() => router.push("/admin/auth/signin")}
            className="px-6 py-3 bg-white text-red-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            Go to Login
          </button>
        </motion.div>
      </div>
    )
  }

  return <>{children}</>
}
