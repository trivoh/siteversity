"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Clock, User, ArrowRight } from "lucide-react"

const featuredArticles = [
  {
    id: "2",
    title: "Revolutionary Gene Therapy Shows Promise for Rare Diseases",
    excerpt: "New breakthrough in genetic medicine offers hope for millions of patients worldwide.",
    category: "Health",
    author: "Dr. Michael Chen",
    publishedAt: "2024-01-14",
    readTime: "6 min read",
    image: "/placeholder.svg?height=400&width=600",
    slug: "gene-therapy-breakthrough-rare-diseases",
  },
  {
    id: "3",
    title: "Global Climate Summit Reaches Historic Agreement",
    excerpt: "World leaders unite on ambitious carbon reduction targets for the next decade.",
    category: "Politics",
    author: "Emma Rodriguez",
    publishedAt: "2024-01-13",
    readTime: "5 min read",
    image: "/placeholder.svg?height=400&width=600",
    slug: "climate-summit-historic-agreement",
  },
  {
    id: "4",
    title: "Quantum Computing Milestone: 1000-Qubit Processor Unveiled",
    excerpt: "Tech giant announces breakthrough that could revolutionize computing power.",
    category: "Technology",
    author: "Alex Thompson",
    publishedAt: "2024-01-12",
    readTime: "7 min read",
    image: "/placeholder.svg?height=400&width=600",
    slug: "quantum-computing-1000-qubit-processor",
  },
]

export function FeaturedArticles() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Featured Articles</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most impactful stories covering the latest developments in technology, health, and global
            affairs.
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Link href={`/article/${article.slug}`}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  {/* Image */}
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          article.category === "Technology"
                            ? "bg-blue-100 text-blue-800"
                            : article.category === "Health"
                              ? "bg-green-100 text-green-800"
                              : "bg-purple-100 text-purple-800"
                        }`}
                      >
                        {article.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 mb-4 line-clamp-2">{article.excerpt}</p>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{article.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/articles"
            className="inline-flex items-center px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg group"
          >
            View All Articles
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
