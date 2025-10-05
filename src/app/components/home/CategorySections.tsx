"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Cpu, Heart, Users } from "lucide-react"

const categories = [
  {
    name: "Technology",
    icon: Cpu,
    description: "Latest innovations, AI breakthroughs, and tech industry insights",
    color: "blue",
    href: "/category/technology",
    articles: [
      {
        title: "The Rise of Quantum Computing in 2024",
        image: "/placeholder.svg?height=200&width=300",
        slug: "quantum-computing-rise-2024",
      },
      {
        title: "AI Ethics: Navigating the Future Responsibly",
        image: "/placeholder.svg?height=200&width=300",
        slug: "ai-ethics-future-responsibility",
      },
    ],
  },
  {
    name: "Health",
    icon: Heart,
    description: "Medical breakthroughs, wellness trends, and healthcare innovations",
    color: "green",
    href: "/category/health",
    articles: [
      {
        title: "Personalized Medicine Revolution",
        image: "/placeholder.svg?height=200&width=300",
        slug: "personalized-medicine-revolution",
      },
      {
        title: "Mental Health in the Digital Age",
        image: "/placeholder.svg?height=200&width=300",
        slug: "mental-health-digital-age",
      },
    ],
  },
  {
    name: "Politics",
    icon: Users,
    description: "Global affairs, policy analysis, and political developments",
    color: "purple",
    href: "/category/politics",
    articles: [
      {
        title: "Democracy in the Digital Era",
        image: "/placeholder.svg?height=200&width=300",
        slug: "democracy-digital-era",
      },
      {
        title: "Climate Policy: Global Perspectives",
        image: "/placeholder.svg?height=200&width=300",
        slug: "climate-policy-global-perspectives",
      },
    ],
  },
]

export function CategorySections() {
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
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Explore by Category</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dive deep into specialized content across our core coverage areas.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="space-y-16">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                {/* Category Info */}
                <div className="lg:col-span-1">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                      category.color === "blue"
                        ? "bg-blue-100"
                        : category.color === "green"
                          ? "bg-green-100"
                          : "bg-purple-100"
                    }`}
                  >
                    <category.icon
                      className={`w-8 h-8 ${
                        category.color === "blue"
                          ? "text-blue-600"
                          : category.color === "green"
                            ? "text-green-600"
                            : "text-purple-600"
                      }`}
                    />
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">{category.name}</h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">{category.description}</p>

                  <Link
                    href={category.href}
                    className={`inline-flex items-center font-semibold transition-colors duration-200 group ${
                      category.color === "blue"
                        ? "text-blue-600 hover:text-blue-700"
                        : category.color === "green"
                          ? "text-green-600 hover:text-green-700"
                          : "text-purple-600 hover:text-purple-700"
                    }`}
                  >
                    Explore {category.name}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </div>

                {/* Featured Articles */}
                <div className="lg:col-span-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {category.articles.map((article, articleIndex) => (
                      <motion.article
                        key={article.slug}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: articleIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="group cursor-pointer"
                      >
                        <Link href={`/article/${article.slug}`}>
                          <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="relative aspect-[3/2] overflow-hidden">
                              <Image
                                src={article.image || "/placeholder.svg"}
                                alt={article.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="p-6">
                              <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
                                {article.title}
                              </h4>
                            </div>
                          </div>
                        </Link>
                      </motion.article>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
