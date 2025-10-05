"use client"

import { motion } from "framer-motion"

export function HomepageSkeleton() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section Skeleton */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
            className="text-center mb-16 space-y-6"
          >
            <div className="h-12 lg:h-16 bg-gray-200 dark:bg-gray-700 rounded w-96 mx-auto"></div>
            <div className="space-y-3 max-w-4xl mx-auto">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mx-auto"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Skeleton */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {[...Array(6)].map((_, categoryIndex) => (
              <CategorySectionSkeleton key={categoryIndex} delay={categoryIndex * 0.1} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function CategorySectionSkeleton({ delay = 0 }: { delay?: number }) {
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
      className="border-b border-gray-200 dark:border-gray-700 pb-16 last:border-b-0"
    >
      {/* Category Header Skeleton */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-32"></div>
          <div className="h-6 w-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
        <div className="hidden sm:block h-12 bg-gray-200 dark:bg-gray-700 rounded w-40"></div>
      </div>

      {/* Category Content Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Featured Article Skeleton */}
        <div className="lg:col-span-2">
          <div className="relative aspect-[16/10] bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer"></div>
            <div className="absolute bottom-6 left-6 right-6 space-y-4">
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-20"></div>
              <div className="space-y-2">
                <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
                <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-4/5"></div>
              </div>
              <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
              <div className="flex items-center space-x-4">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Articles Skeleton */}
        <div className="space-y-6">
          {[...Array(2)].map((_, articleIndex) => (
            <div key={articleIndex} className="flex space-x-4">
              <div className="relative w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer"></div>
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="space-y-1">
                  <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                  <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
                  <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/5"></div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))}

          {/* View More Link Skeleton */}
          <div className="flex items-center space-x-2">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
            <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
