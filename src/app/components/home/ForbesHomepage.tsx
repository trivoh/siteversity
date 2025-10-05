"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { FaArrowRight, FaClock, FaUser } from "react-icons/fa"

const categories = [
  {
    name: "Money",
    slug: "money",
    color: "orange",
    description: "Financial insights, market analysis, and investment strategies",
    featuredArticle: {
      title: "Bitcoin Surges Past $50K as Institutional Adoption Accelerates",
      excerpt:
        "Major corporations and financial institutions continue to embrace cryptocurrency, driving unprecedented market growth.",
      image: "/images/money-hero.png",
      author: "Sarah Johnson",
      readTime: "5 min read",
      publishedAt: "2024-01-15",
    },
    articles: [
      {
        title: "Inside The Global 2000: Trump's Tariffs Haven't Stopped The World's Growth... Yet",
        image: "/placeholder.svg?height=200&width=300",
        author: "Hank Tucker",
        readTime: "4 min read",
      },
      {
        title: "Federal Reserve Signals Interest Rate Changes Ahead",
        image: "/placeholder.svg?height=200&width=300",
        author: "Michael Chen",
        readTime: "6 min read",
      },
    ],
  },
  {
    name: "Innovation",
    slug: "innovation",
    color: "blue",
    description: "Technology breakthroughs, startup stories, and digital transformation",
    featuredArticle: {
      title: "US And Israel Should Prepare For Destructive Iranian Cyberattacks, Ex-Intel Officer Says",
      excerpt:
        "Cybersecurity experts warn of escalating digital warfare threats as geopolitical tensions rise globally.",
      image: "/images/innovation-hero.png",
      author: "Thomas Brewster",
      readTime: "7 min read",
      publishedAt: "2024-01-14",
    },
    articles: [
      {
        title: "AI Revolution: How Machine Learning is Transforming Healthcare",
        image: "/placeholder.svg?height=200&width=300",
        author: "Dr. Emily Watson",
        readTime: "8 min read",
      },
      {
        title: "Quantum Computing Breakthrough Could Change Everything",
        image: "/placeholder.svg?height=200&width=300",
        author: "Alex Thompson",
        readTime: "5 min read",
      },
    ],
  },
  {
    name: "Lifestyle",
    slug: "lifestyle",
    color: "green",
    description: "Luxury living, wellness trends, and cultural insights",
    featuredArticle: {
      title: "The Kings Of CBD Are Now Cooking Up Plans To Make Billion-Dollar Meds From Cannabis And Mushrooms",
      excerpt:
        "Entrepreneurs pivot from CBD to pharmaceutical-grade treatments, targeting billion-dollar medical markets.",
      image: "/images/lifestyle-hero.png",
      author: "Will Yakowicz",
      readTime: "6 min read",
      publishedAt: "2024-01-13",
    },
    articles: [
      {
        title: "Luxury Real Estate Market Sees Record Breaking Sales",
        image: "/placeholder.svg?height=200&width=300",
        author: "Jennifer Martinez",
        readTime: "4 min read",
      },
      {
        title: "Wellness Tourism: The $639 Billion Industry Boom",
        image: "/placeholder.svg?height=200&width=300",
        author: "David Park",
        readTime: "7 min read",
      },
    ],
  },
  {
    name: "Politics",
    slug: "politics",
    color: "red",
    description: "Political analysis, policy insights, and global affairs",
    featuredArticle: {
      title: "Election 2024: Key Battleground States Show Surprising Trends",
      excerpt: "Latest polling data reveals unexpected shifts in voter preferences across crucial swing states.",
      image: "/placeholder.svg?height=400&width=600",
      author: "Robert Chen",
      readTime: "9 min read",
      publishedAt: "2024-01-12",
    },
    articles: [
      {
        title: "Climate Policy: Global Leaders Reach Historic Agreement",
        image: "/placeholder.svg?height=200&width=300",
        author: "Emma Rodriguez",
        readTime: "6 min read",
      },
      {
        title: "Trade Wars: Economic Impact on Global Markets",
        image: "/placeholder.svg?height=200&width=300",
        author: "James Wilson",
        readTime: "5 min read",
      },
    ],
  },
  {
    name: "Health",
    slug: "health",
    color: "purple",
    description: "Medical breakthroughs, wellness insights, and healthcare innovation",
    featuredArticle: {
      title: "Revolutionary Gene Therapy Shows 95% Success Rate in Clinical Trials",
      excerpt: "Breakthrough treatment for rare genetic disorders offers new hope for millions of patients worldwide.",
      image: "/placeholder.svg?height=400&width=600",
      author: "Dr. Lisa Chang",
      readTime: "8 min read",
      publishedAt: "2024-01-11",
    },
    articles: [
      {
        title: "Mental Health: Digital Therapy Apps Show Promise",
        image: "/placeholder.svg?height=200&width=300",
        author: "Dr. Mark Stevens",
        readTime: "5 min read",
      },
      {
        title: "Longevity Research: Scientists Extend Lifespan in Trials",
        image: "/placeholder.svg?height=200&width=300",
        author: "Dr. Anna Kim",
        readTime: "7 min read",
      },
    ],
  },
  {
    name: "Technology",
    slug: "technology",
    color: "indigo",
    description: "Tech trends, gadget reviews, and digital innovation",
    featuredArticle: {
      title: "Apple's Next-Gen Chip Architecture Promises 50% Performance Boost",
      excerpt:
        "Revolutionary silicon design could reshape the entire semiconductor industry and mobile computing landscape.",
      image: "/placeholder.svg?height=400&width=600",
      author: "Tech Insider",
      readTime: "6 min read",
      publishedAt: "2024-01-10",
    },
    articles: [
      {
        title: "5G Networks: Global Rollout Accelerates Despite Challenges",
        image: "/placeholder.svg?height=200&width=300",
        author: "Network Expert",
        readTime: "4 min read",
      },
      {
        title: "Autonomous Vehicles: Tesla's Latest Self-Driving Update",
        image: "/placeholder.svg?height=200&width=300",
        author: "Auto Analyst",
        readTime: "8 min read",
      },
    ],
  },
]

function ForbesHomepage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 font-serif">
              Professional Insights
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Stay informed with expert analysis across technology, finance, politics, health, and lifestyle
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {categories.map((category, index) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="border-b border-gray-200 dark:border-gray-700 pb-16 last:border-b-0"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white font-serif">
                      {category.name}
                    </h2>
                    <Link
                      href={`/${category.slug}`}
                      className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                    >
                      <FaArrowRight size={24} />
                    </Link>
                  </div>
                  <Link
                    href={`/${category.slug}`}
                    className="hidden sm:inline-flex items-center px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors duration-200"
                  >
                    View All {category.name}
                  </Link>
                </div>

                {/* Category Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Featured Article */}
                  <div className="lg:col-span-2">
                    <Link href={`/${category.slug}`} className="group block">
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                        <Image
                          src={category.featuredArticle.image || "/placeholder.svg"}
                          alt={category.featuredArticle.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        <div className="absolute bottom-6 left-6 right-6">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
                              category.color === "orange"
                                ? "bg-orange-100 text-orange-800"
                                : category.color === "blue"
                                  ? "bg-blue-100 text-blue-800"
                                  : category.color === "green"
                                    ? "bg-green-100 text-green-800"
                                    : category.color === "red"
                                      ? "bg-red-100 text-red-800"
                                      : category.color === "purple"
                                        ? "bg-purple-100 text-purple-800"
                                        : "bg-indigo-100 text-indigo-800"
                            }`}
                          >
                            {category.name}
                          </span>
                          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 font-serif group-hover:text-blue-300 transition-colors duration-200">
                            {category.featuredArticle.title}
                          </h3>
                          <p className="text-gray-200 text-lg mb-4 line-clamp-2">{category.featuredArticle.excerpt}</p>
                          <div className="flex items-center space-x-4 text-gray-300 text-sm">
                            <div className="flex items-center space-x-1">
                              <FaUser size={12} />
                              <span>{category.featuredArticle.author}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <FaClock size={12} />
                              <span>{category.featuredArticle.readTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Sidebar Articles */}
                  <div className="space-y-6">
                    {category.articles.map((article, articleIndex) => (
                      <motion.article
                        key={articleIndex}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: articleIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="group cursor-pointer"
                      >
                        <Link href={`/${category.slug}`}>
                          <div className="flex space-x-4">
                            <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                              <Image
                                src={article.image || "/placeholder.svg"}
                                alt={article.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 font-serif">
                                {article.title}
                              </h4>
                              <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400">
                                <span>{article.author}</span>
                                <span>•</span>
                                <span>{article.readTime}</span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.article>
                    ))}

                    {/* View More Link */}
                    <Link
                      href={`/${category.slug}`}
                      className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors duration-200 group"
                    >
                      <span>More from {category.name}</span>
                      <FaArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ForbesHomepage
