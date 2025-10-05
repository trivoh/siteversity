"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  FaHome,
  FaPlus,
  FaEdit,
  FaChartBar,
  FaFileAlt,
  FaCog,
  FaUsers,
  FaTags,
  FaImage,
  FaEye,
  FaBars,
  FaTimes,
  FaRocket,
  FaShieldAlt,
} from "react-icons/fa"

const navigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: FaHome,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    description: "Overview & stats",
  },
  {
    name: "Analytics",
    href: "/admin/analytics",
    icon: FaChartBar,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-900/20",
    description: "Performance insights",
  },
  {
    name: "Create Blog",
    href: "/admin/blogs/new",
    icon: FaPlus,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    description: "Write new content",
  },
  {
    name: "All Blogs",
    href: "/admin/blogs",
    icon: FaFileAlt,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    description: "Manage content",
  },
  {
    name: "Drafts",
    href: "/admin/blogs/drafts",
    icon: FaEdit,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
    description: "Unpublished posts",
  },
  {
    name: "Featured",
    href: "/admin/blogs/featured",
    icon: FaEye,
    color: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-900/20",
    description: "Highlighted content",
  },
  {
    name: "Categories",
    href: "/admin/categories",
    icon: FaTags,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
    description: "Content organization",
  },
  {
    name: "Media Library",
    href: "/admin/media",
    icon: FaImage,
    color: "text-pink-600",
    bgColor: "bg-pink-50 dark:bg-pink-900/20",
    description: "Images & files",
  },
  {
    name: "Users",
    href: "/admin/users",
    icon: FaUsers,
    color: "text-teal-600",
    bgColor: "bg-teal-50 dark:bg-teal-900/20",
    description: "User management",
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: FaCog,
    color: "text-gray-600",
    bgColor: "bg-gray-50 dark:bg-gray-900/20",
    description: "System config",
  },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <motion.button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-3 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {isMobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <FaTimes className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <FaBars className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -320 }}
        animate={{ x: isMobileMenuOpen ? 0 : -320 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-white dark:bg-gray-900 shadow-2xl lg:translate-x-0 lg:static lg:inset-0 border-r border-gray-200 dark:border-gray-800`}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-20 shrink-0 items-center justify-between px-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                <FaRocket className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  SITEVERSITY
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Admin Panel</span>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigation.map((item, index) => {
              const isActive = pathname === item.href
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`group flex items-center px-4 py-4 text-sm font-medium rounded-xl transition-all duration-200 ${
                      isActive
                        ? `${item.bgColor} ${item.color} shadow-lg border border-current/20`
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`mr-4 h-6 w-6 ${isActive ? item.color : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"}`}
                    >
                      <item.icon className="h-6 w-6" />
                    </motion.div>
                    <div className="flex-1">
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-xs opacity-75">{item.description}</div>
                    </div>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="w-2 h-2 bg-current rounded-full"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </Link>
                </motion.div>
              )
            })}
          </nav>

          {/* User Profile */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center space-x-3 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-semibold">
                <FaShieldAlt className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Admin User</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Super Administrator</p>
                <div className="flex items-center mt-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium">Online</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  )
}
