"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { FaPlus, FaEye, FaEdit, FaChartLine, FaClock } from "react-icons/fa"
import Link from "next/link"

interface DashboardStats {
  totalBlogs: number
  publishedBlogs: number
  draftBlogs: number
  totalViews: number
  todayViews: number
  weeklyGrowth: number
}

const statsCards = [
  {
    name: "Total Blogs",
    key: "totalBlogs",
    icon: FaEdit,
    color: "blue",
    bgGradient: "from-blue-500 to-blue-600",
  },
  {
    name: "Published",
    key: "publishedBlogs",
    icon: FaEye,
    color: "green",
    bgGradient: "from-green-500 to-green-600",
  },
  {
    name: "Drafts",
    key: "draftBlogs",
    icon: FaClock,
    color: "yellow",
    bgGradient: "from-yellow-500 to-yellow-600",
  },
  {
    name: "Total Views",
    key: "totalViews",
    icon: FaChartLine,
    color: "purple",
    bgGradient: "from-purple-500 to-purple-600",
  },
]

export function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalBlogs: 0,
    publishedBlogs: 0,
    draftBlogs: 0,
    totalViews: 0,
    todayViews: 0,
    weeklyGrowth: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch("/api/analytics")
      const data = await response.json()
      setStats({
        totalBlogs: data.totalBlogs,
        publishedBlogs: data.publishedBlogs,
        draftBlogs: data.draftBlogs,
        totalViews: data.totalViews,
        todayViews: Math.floor(data.totalViews * 0.05), // Mock today's views
        weeklyGrowth: 12.5, // Mock weekly growth
      })
    } catch (error) {
      console.error("Error fetching dashboard stats:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">Dashboard Overview</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Welcome back! Here's what's happening with your blog today.
        </p>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <Link href="/admin/blogs/new">
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white cursor-pointer shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <div className="flex items-center space-x-3">
              <FaPlus className="w-8 h-8" />
              <div>
                <h3 className="text-lg font-semibold">Add New Blog</h3>
                <p className="text-blue-100">Create a new blog post</p>
              </div>
            </div>
          </motion.div>
        </Link>

        <Link href="/admin/analytics">
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl text-white cursor-pointer shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <div className="flex items-center space-x-3">
              <FaChartLine className="w-8 h-8" />
              <div>
                <h3 className="text-lg font-semibold">View Analytics</h3>
                <p className="text-green-100">Detailed insights</p>
              </div>
            </div>
          </motion.div>
        </Link>

        <Link href="/admin/blogs">
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl text-white cursor-pointer shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <div className="flex items-center space-x-3">
              <FaEdit className="w-8 h-8" />
              <div>
                <h3 className="text-lg font-semibold">Manage Blogs</h3>
                <p className="text-orange-100">Edit existing posts</p>
              </div>
            </div>
          </motion.div>
        </Link>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card, index) => (
          <motion.div
            key={card.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="relative overflow-hidden rounded-xl bg-white dark:bg-gray-800 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{card.name}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {loading ? (
                    <div className="h-8 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                  ) : (
                    stats[card.key as keyof DashboardStats].toLocaleString()
                  )}
                </p>
              </div>
              <div className={`p-3 rounded-lg bg-gradient-to-r ${card.bgGradient}`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>

            {/* Animated background */}
            <motion.div
              className={`absolute inset-0 bg-gradient-to-r ${card.bgGradient} opacity-0 hover:opacity-5 transition-opacity duration-300`}
              initial={{ scale: 0 }}
              whileHover={{ scale: 1 }}
            />
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white font-serif">Recent Activity</h2>
          <Link
            href="/admin/blogs"
            className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
          >
            View All
          </Link>
        </div>

        <div className="space-y-4">
          {[1, 2, 3].map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                <FaEdit className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">New blog post published</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">"AI Revolution in Healthcare" by Arslan</p>
              </div>
              <div className="text-xs text-gray-400">2 hours ago</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
