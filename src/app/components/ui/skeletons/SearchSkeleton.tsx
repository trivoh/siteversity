"use client"

import { motion } from "framer-motion"

export function SearchResultsSkeleton() {
  return (
    <div className="space-y-8">
      {/* Search Header Skeleton */}
      <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-64 mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32"></div>
      </div>

      {/* Search Results Skeleton */}
      <div className="space-y-6">
        {[...Array(8)].map((_, index) => (
          <SearchResultItemSkeleton key={index} delay={index * 0.1} />
        ))}
      </div>
    </div>
  )
}

function SearchResultItemSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 1.5,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "reverse",
        delay,
      }}
      className="flex space-x-4 p-6 border border-gray-200 dark:border-gray-700 rounded-lg"
    >
      <div className="relative w-32 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer"></div>
      </div>

      <div className="flex-1 space-y-3">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
        </div>
      </div>
    </motion.div>
  )
}
