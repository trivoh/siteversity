"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { FaBars, FaUser, FaMoon, FaSun, FaChevronDown } from "react-icons/fa"
import { Sidebar } from "./Sidebar"
import { UserDropdown } from "./UserDropdown"
import { AuthModal } from "../auth/AuthModal"

export function Header() {
  const { data: session } = useSession()
  const [darkMode, setDarkMode] = useState(false)
  const [showTransition, setShowTransition] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Dark mode initialization
  useEffect(() => {
    const isDarkMode = localStorage.getItem("darkmode") === "true"
    setDarkMode(isDarkMode)
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("darkmode", "true")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("darkmode", "false")
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setShowTransition(true)
    setTimeout(() => setDarkMode((prev) => !prev), 300)
    setTimeout(() => setShowTransition(false), 800)
  }

  const getInitials = (name: string) => {
    return name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <>
      {/* Dark Mode Transition Overlay */}
      <AnimatePresence>
        {showTransition && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className={`fixed inset-0 z-[9999] ${darkMode ? "bg-white" : "bg-gray-900"}`}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-800"
            : "bg-white dark:bg-gray-900 shadow-sm"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Left - Hamburger Menu */}
            <motion.button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaBars className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </motion.button>

            {/* Center - Logo */}
            <motion.div
              className="absolute left-1/2 transform -translate-x-1/2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Link href="/" className="flex items-center">
                <div className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  SITEVERSITY
                </div>
              </Link>
            </motion.div>

            {/* Right - Dark Mode & User */}
            <div className="flex items-center space-x-3">
              {/* Dark Mode Toggle */}
              <motion.button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
                whileHover={{ scale: 1.05, rotate: 180 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <AnimatePresence mode="wait">
                  {darkMode ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -180, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 180, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FaSun className="w-5 h-5 text-yellow-500" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 180, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -180, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FaMoon className="w-5 h-5 text-gray-700" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* User Profile */}
              <div className="relative">
                <motion.button
                  onClick={() => {
                    if (session?.user) {
                      setIsDropdownOpen(!isDropdownOpen)
                    } else {
                      setIsAuthModalOpen(true)
                    }
                  }}
                  className="flex items-center space-x-2 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {session?.user ? (
                    <>
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center font-semibold text-sm">
                        {getInitials(session.user.name || "U")}
                      </div>
                      <FaChevronDown
                        className={`w-3 h-3 text-gray-500 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <FaUser className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                      <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Sign In
                      </span>
                    </div>
                  )}
                </motion.button>

                {/* User Dropdown */}
                <UserDropdown isOpen={isDropdownOpen} onClose={() => setIsDropdownOpen(false)} user={session?.user} />
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  )
}
