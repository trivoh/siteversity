"use client"

import type React from "react"

import { SessionProvider } from "next-auth/react"
import { AdminSidebar } from "./components/AdminSidebar"
import { AdminHeader } from "./components/AdminHeader"
import { AdminAuthGuard } from "./components/AdminAuthGuard"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SessionProvider>
      <AdminAuthGuard>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
          {/* Sidebar */}
          <AdminSidebar />

          {/* Main Content */}
          <div className="flex-1 flex flex-col lg:ml-72">
            <AdminHeader />
            <main className="flex-1 p-6 lg:p-8 pt-20 lg:pt-24">
              <div className="max-w-7xl mx-auto">{children}</div>
            </main>
          </div>
        </div>
      </AdminAuthGuard>
    </SessionProvider>
  )
}
