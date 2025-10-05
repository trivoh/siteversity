"use client"

import { motion } from "framer-motion"

export function CategoryPageSkeleton() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 animate-pulse">
      {/* Breadcrumb Skeleton */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
          </div>
        </div>
      </div>

      {/* Category Header Skeleton */}
      <div className="border-b-2 border-gray-900 dark:border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-48"></div>
            <div className="h-6 w-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>

      {/* Category Tags Skeleton */}
      <div className="bg-gray-100 dark:bg-gray-800 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 overflow-x-auto">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-8 bg-gray-200 dark:bg-gray-700 rounded px-3 py-1 whitespace-nowrap">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Article Skeleton */}
          <div className="lg:col-span-2">
            <FeaturedArticleSkeleton />
          </div>

          {/* Sidebar Skeleton */}
          <div className="space-y-8">
            {[...Array(3)].map((_, i) => (
              <SidebarArticleSkeleton key={i} />
            ))}
          </div>
        </div>

        {/* More Articles Skeleton */}
        <div className="mt-16 pt-16 border-t border-gray-200 dark:border-gray-700">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48 mb-8"></div>
          <MoreArticlesSkeleton />
        </div>
      </div>
    </div>
  )
}

export function FeaturedArticleSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
      className="space-y-6"
    >
      {/* Image Skeleton */}
      <div className="relative aspect-[16/10] bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer"></div>
        <div className="absolute top-4 left-4">
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-20"></div>
        </div>
      </div>

      {/* Title Skeleton */}
      <div className="space-y-3">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/5"></div>
      </div>

      {/* Excerpt Skeleton */}
      <div className="space-y-2">
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-4/6"></div>
      </div>

      {/* Author Info Skeleton */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
        </div>
        <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
      </div>
    </motion.div>
  )
}

export function SidebarArticleSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
      className="space-y-4"
    >
      {/* Image Skeleton */}
      <div className="relative aspect-[16/10] bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer"></div>
        <div className="absolute top-3 left-3">
          <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
        </div>
      </div>

      {/* Title Skeleton */}
      <div className="space-y-2">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
      </div>

      {/* Author Info Skeleton */}
      <div className="flex items-center space-x-3">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
      </div>
    </motion.div>
  )
}

export function MoreArticlesSkeleton() {
  return (
    <div className="space-y-8">
      {[...Array(5)].map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
            delay: index * 0.1,
          }}
          className="flex space-x-6 pb-8 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
        >
          <div className="flex-1 space-y-4">
            {/* Meta Info Skeleton */}
            <div className="flex items-center space-x-2">
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
            </div>

            {/* Title Skeleton */}
            <div className="space-y-2">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            </div>

            {/* Excerpt Skeleton */}
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
            </div>

            {/* Author Skeleton */}
            <div className="flex items-center space-x-3">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
            </div>
          </div>

          {/* Image Skeleton */}
          <div className="relative w-32 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer"></div>
          </div>

          {/* Bookmark Skeleton */}
          <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded self-start"></div>
        </motion.div>
      ))}
    </div>
  )
}
