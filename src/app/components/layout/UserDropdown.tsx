"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { FaCog, FaSignOutAlt, FaUserShield, FaHeart, FaBookmark, FaUser, FaChartBar } from "react-icons/fa"

interface UserDropdownProps {
  isOpen: boolean
  onClose: () => void
  user?: {
    id: string
    email: string
    name: string
    role: "admin" | "user"
  }
}

export function UserDropdown({ isOpen, onClose, user }: UserDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen, onClose])

  if (!user) return null

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" })
    onClose()
  }

  const userMenuItems = [
    {
      icon: FaUser,
      label: "Profile",
      href: "/profile",
      color: "text-blue-600",
    },
    {
      icon: FaHeart,
      label: "Favorites",
      href: "/favorites",
      color: "text-red-600",
    },
    {
      icon: FaBookmark,
      label: "Reading List",
      href: "/reading-list",
      color: "text-green-600",
    },
    {
      icon: FaCog,
      label: "Settings",
      href: "/settings",
      color: "text-gray-600",
    },
  ]

  const adminMenuItems = [
    {
      icon: FaChartBar,
      label: "Admin Dashboard",
      href: "/admin",
      color: "text-purple-600",
    },
    {
      icon: FaUserShield,
      label: "Admin Settings",
      href: "/admin/settings",
      color: "text-indigo-600",
    },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dropdownRef}
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.2 }}
          className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
        >
          {/* User Info */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center font-semibold">
                {user.name
                  ?.split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 dark:text-white truncate">{user.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                    user.role === "admin"
                      ? "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
                      : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                  }`}
                >
                  {user.role === "admin" ? "Admin" : "User"}
                </span>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {/* User Menu Items */}
            {userMenuItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={item.href} onClick={onClose}>
                  <div className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer">
                    <item.icon className={`w-4 h-4 ${item.color}`} />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{item.label}</span>
                  </div>
                </Link>
              </motion.div>
            ))}

            {/* Admin Menu Items */}
            {user.role === "admin" && (
              <>
                <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
                {adminMenuItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (userMenuItems.length + index) * 0.05 }}
                  >
                    <Link href={item.href} onClick={onClose}>
                      <div className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer">
                        <item.icon className={`w-4 h-4 ${item.color}`} />
                        <span className="text-gray-700 dark:text-gray-300 font-medium">{item.label}</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </>
            )}

            {/* Sign Out */}
            <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
            <motion.button
              onClick={handleSignOut}
              className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200 text-red-600 dark:text-red-400"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (userMenuItems.length + adminMenuItems.length) * 0.05 }}
            >
              <FaSignOutAlt className="w-4 h-4" />
              <span className="font-medium">Sign Out</span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
