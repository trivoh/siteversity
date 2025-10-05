"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { TrendingUp, Hash } from "lucide-react"

const trendingTopics = [
  { name: "Artificial Intelligence", count: 1247, href: "/topic/artificial-intelligence" },
  { name: "Climate Change", count: 892, href: "/topic/climate-change" },
  { name: "Cryptocurrency", count: 756, href: "/topic/cryptocurrency" },
  { name: "Space Exploration", count: 634, href: "/topic/space-exploration" },
  { name: "Mental Health", count: 589, href: "/topic/mental-health" },
  { name: "Renewable Energy", count: 523, href: "/topic/renewable-energy" },
  { name: "Cybersecurity", count: 467, href: "/topic/cybersecurity" },
  { name: "Gene Therapy", count: 398, href: "/topic/gene-therapy" },
]

export function TrendingTopics() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <TrendingUp className="w-8 h-8 text-blue-600 mr-3" />
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Trending Topics</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the most discussed topics and trending conversations in our community.
          </p>
        </motion.div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingTopics.map((topic, index) => (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                href={topic.href}
                className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <Hash className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-500 font-medium">{topic.count.toLocaleString()} articles</span>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                  {topic.name}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
