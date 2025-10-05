"use client"
import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { motion } from "framer-motion"
import { FaLock, FaUser, FaShieldAlt, FaKey, FaEnvelope } from "react-icons/fa"
import toast from "react-hot-toast"

export function AdminSettings() {
  const { data: session } = useSession()
  const [activeTab, setActiveTab] = useState("profile")
  const [loading, setLoading] = useState(false)
  const [emailLoading, setEmailLoading] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [passwordForm, setPasswordForm] = useState({
    newPassword: "",
    confirmPassword: "",
  })

  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
  })

  useEffect(() => {
    if (session?.user) {
      setProfileForm({
        name: session.user.name || "",
        email: session.user.email || "",
      })
    }
  }, [session])

  const handleSendPasswordResetEmail = async () => {
    if (!session?.user?.email) {
      toast.error("No email address found")
      return
    }

    setEmailLoading(true)

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: session.user.email,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to send reset email")
      }

      toast.success("Password reset link sent to your email!")
    } catch (error: any) {
      console.error("Send reset email error:", error)
      toast.error(error.message || "Failed to send reset email")
    } finally {
      setEmailLoading(false)
    }
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[a-z]/.test(password)) strength++
    if (/\d/.test(password)) strength++
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++

    return strength
  }

  const getPasswordStrengthLabel = (strength: number) => {
    switch (strength) {
      case 0:
      case 1:
        return { label: "Very Weak", color: "text-red-500" }
      case 2:
        return { label: "Weak", color: "text-orange-500" }
      case 3:
        return { label: "Fair", color: "text-yellow-500" }
      case 4:
        return { label: "Good", color: "text-blue-500" }
      case 5:
        return { label: "Strong", color: "text-green-500" }
      default:
        return { label: "Very Weak", color: "text-red-500" }
    }
  }

  const passwordStrength = getPasswordStrength(passwordForm.newPassword)
  const strengthInfo = getPasswordStrengthLabel(passwordStrength)

  const tabs = [
    { id: "profile", label: "Profile", icon: FaUser },
    { id: "security", label: "Security", icon: FaShieldAlt },
    { id: "password", label: "Change Password", icon: FaLock },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">Admin Settings</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Manage your account settings and security preferences.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-1"
        >
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                <tab.icon className="w-5 h-5 mr-3" />
                {tab.label}
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Profile Information</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    View your account information. Contact support to make changes.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={profileForm.name}
                      readOnly
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileForm.email}
                      readOnly
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <FaShieldAlt className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">Account Security</h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        Your account is secured with administrator-level privileges. Profile changes require system
                        administrator approval.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Security Overview</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Monitor your account security and access information.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                        <FaShieldAlt className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-green-800 dark:text-green-200">Account Status</h3>
                        <p className="text-sm text-green-600 dark:text-green-400">Active & Secure</p>
                      </div>
                    </div>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Your administrator account is active and properly secured with strong authentication.
                    </p>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                        <FaKey className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Access Level</h3>
                        <p className="text-sm text-blue-600 dark:text-blue-400">Super Administrator</p>
                      </div>
                    </div>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      You have full administrative access to all system features and settings.
                    </p>
                  </div>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-2">
                    Security Recommendations
                  </h4>
                  <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                    <li>• Change your password regularly (every 90 days)</li>
                    <li>• Use a strong, unique password</li>
                    <li>• Monitor login activity regularly</li>
                    <li>• Keep your browser and system updated</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "password" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Change Password</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    For security reasons, we'll send a password reset link to your email address.
                  </p>
                </div>

                {/* Email Verification Method */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <FaEnvelope className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                        Secure Password Reset
                      </h3>
                      <p className="text-blue-700 dark:text-blue-300 mb-4">
                        We'll send a secure password reset link to <strong>{session?.user?.email}</strong>. Click the
                        link in your email to create a new password.
                      </p>

                      <motion.button
                        onClick={handleSendPasswordResetEmail}
                        disabled={emailLoading}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {emailLoading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                            Sending Email...
                          </>
                        ) : (
                          <>
                            <FaEnvelope className="w-5 h-5 mr-2" />
                            Send Password Reset Email
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Security Notice */}
                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <FaShieldAlt className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-sm font-medium text-amber-800 dark:text-amber-200 mb-1">Security Notice</h4>
                      <p className="text-sm text-amber-700 dark:text-amber-300">
                        For your security, we don't allow password changes without email verification. The reset link
                        will expire in 1 hour for your protection.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Password Requirements Info */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    New Password Requirements:
                  </h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• At least 8 characters long</li>
                    <li>• Contains uppercase letters (A-Z)</li>
                    <li>• Contains lowercase letters (a-z)</li>
                    <li>• Contains numbers (0-9)</li>
                    <li>• Contains special characters (!@#$%^&*)</li>
                  </ul>
                </div>

                {/* Help Section */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Need Help?</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    If you don't receive the password reset email within a few minutes, check your spam folder or
                    contact system administrator for assistance.
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
