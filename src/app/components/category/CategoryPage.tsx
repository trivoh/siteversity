"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { FaArrowRight, FaBookmark } from "react-icons/fa"

interface CategoryPageProps {
  category: string
}

const categoryData = {
  money: {
    name: "Money",
    color: "orange",
    tags: ["Investing", "Cryptocurrency", "Markets", "Banking", "Real Estate", "Personal Finance"],
    featuredArticle: {
      title: "Bitcoin Surges Past $50K as Institutional Adoption Accelerates",
      excerpt:
        "Major corporations and financial institutions continue to embrace cryptocurrency, driving unprecedented market growth and mainstream acceptance.",
      image: "/images/money-hero.png",
      author: "Sarah Johnson",
      readTime: "5 min read",
      publishedAt: "2024-01-15",
      isPremium: true,
    },
    sidebarArticles: [
      {
        title: "Inside The Global 2000: Trump's Tariffs Haven't Stopped The World's Growth... Yet",
        image: "/placeholder.svg?height=200&width=300",
        author: "Hank Tucker",
        readTime: "4 min read",
        isPremium: false,
      },
      {
        title: "Federal Reserve Signals Major Interest Rate Changes Ahead",
        image: "/placeholder.svg?height=200&width=300",
        author: "Michael Chen",
        readTime: "6 min read",
        isPremium: true,
      },
      {
        title: "Stock Market Volatility: What Investors Need to Know",
        image: "/placeholder.svg?height=200&width=300",
        author: "Jennifer Walsh",
        readTime: "3 min read",
        isPremium: false,
      },
    ],
    moreArticles: [
      {
        title: "Senate Kills 10-Year State-Level AI Ban Tucked In Trump's Budget Bill",
        excerpt:
          "Consumer and child safety groups applaud Senate's rare 99-1 vote to protect states' right to police artificial intelligence.",
        author: "Tor Constantino, MBA",
        role: "Contributor",
        timeAgo: "1 minute ago",
        image: "/placeholder.svg?height=150&width=200",
      },
      {
        title: "20 Warning Signs You're Mistaking Mere Motion For Innovation",
        excerpt:
          "Real innovation delivers more than just motion; it adds measurable value, like improved customer experiences, operational efficiency or strategic transformation.",
        author: "Expert Panel",
        role: "Forbes Councils Member",
        timeAgo: "28 minutes ago",
        image: "/placeholder.svg?height=150&width=200",
        isCouncilPost: true,
      },
      {
        title: "Cryptocurrency Market Shows Signs of Recovery After Recent Dip",
        excerpt:
          "Digital assets rebound as institutional investors continue to show confidence in long-term blockchain technology adoption.",
        author: "Alex Thompson",
        role: "Forbes Staff",
        timeAgo: "1 hour ago",
        image: "/placeholder.svg?height=150&width=200",
      },
    ],
  },
  innovation: {
    name: "Innovation",
    color: "blue",
    tags: ["AI", "Big Data", "Cloud", "Advanced Network Solutions", "Cloud 100", "Consumer Tech"],
    featuredArticle: {
      title: "US And Israel Should Prepare For Destructive Iranian Cyberattacks, Ex-Intel Officer Says",
      excerpt:
        "Cybersecurity experts warn of escalating digital warfare threats as geopolitical tensions rise globally, urging immediate defensive measures.",
      image: "/images/innovation-hero.png",
      author: "Thomas Brewster",
      readTime: "7 min read",
      publishedAt: "2024-01-14",
      isPremium: true,
    },
    sidebarArticles: [
      {
        title: "AI Revolution: How Machine Learning is Transforming Healthcare",
        image: "/placeholder.svg?height=200&width=300",
        author: "Dr. Emily Watson",
        readTime: "8 min read",
        isPremium: false,
      },
      {
        title: "Quantum Computing Breakthrough Could Change Everything",
        image: "/placeholder.svg?height=200&width=300",
        author: "Alex Thompson",
        readTime: "5 min read",
        isPremium: true,
      },
      {
        title: "5G Networks: The Future of Connectivity is Here",
        image: "/placeholder.svg?height=200&width=300",
        author: "Network Expert",
        readTime: "4 min read",
        isPremium: false,
      },
    ],
    moreArticles: [
      {
        title: "Senate Kills 10-Year State-Level AI Ban Tucked In Trump's Budget Bill",
        excerpt:
          "Consumer and child safety groups applaud Senate's rare 99-1 vote to protect states' right to police artificial intelligence.",
        author: "Tor Constantino, MBA",
        role: "Contributor",
        timeAgo: "1 minute ago",
        image: "/placeholder.svg?height=150&width=200",
      },
      {
        title: "20 Warning Signs You're Mistaking Mere Motion For Innovation",
        excerpt:
          "Real innovation delivers more than just motion; it adds measurable value, like improved customer experiences, operational efficiency or strategic transformation.",
        author: "Expert Panel",
        role: "Forbes Councils Member",
        timeAgo: "28 minutes ago",
        image: "/placeholder.svg?height=150&width=200",
        isCouncilPost: true,
      },
    ],
  },
  lifestyle: {
    name: "Lifestyle",
    color: "green",
    tags: ["Luxury", "Travel", "Wellness", "Fashion", "Food & Drink", "Entertainment"],
    featuredArticle: {
      title: "The Kings Of CBD Are Now Cooking Up Plans To Make Billion-Dollar Meds From Cannabis And Mushrooms",
      excerpt:
        "Entrepreneurs pivot from CBD to pharmaceutical-grade treatments, targeting billion-dollar medical markets with innovative approaches.",
      image: "/images/lifestyle-hero.png",
      author: "Will Yakowicz",
      readTime: "6 min read",
      publishedAt: "2024-01-13",
      isPremium: false,
    },
    sidebarArticles: [
      {
        title: "Luxury Real Estate Market Sees Record Breaking Sales",
        image: "/placeholder.svg?height=200&width=300",
        author: "Jennifer Martinez",
        readTime: "4 min read",
        isPremium: false,
      },
      {
        title: "Wellness Tourism: The $639 Billion Industry Boom",
        image: "/placeholder.svg?height=200&width=300",
        author: "David Park",
        readTime: "7 min read",
        isPremium: true,
      },
    ],
    moreArticles: [
      {
        title: "Luxury Travel Trends: Private Jets and Exclusive Destinations",
        excerpt:
          "High-net-worth individuals are reshaping the travel industry with unprecedented demand for privacy and exclusivity.",
        author: "Travel Expert",
        role: "Forbes Staff",
        timeAgo: "2 hours ago",
        image: "/placeholder.svg?height=150&width=200",
      },
    ],
  },
  politics: {
    name: "Politics",
    color: "red",
    tags: ["Elections", "Policy", "International", "Government", "Law", "Democracy"],
    featuredArticle: {
      title: "Election 2024: Key Battleground States Show Surprising Trends",
      excerpt:
        "Latest polling data reveals unexpected shifts in voter preferences across crucial swing states, reshaping campaign strategies.",
      image: "/placeholder.svg?height=400&width=600",
      author: "Robert Chen",
      readTime: "9 min read",
      publishedAt: "2024-01-12",
      isPremium: true,
    },
    sidebarArticles: [
      {
        title: "Climate Policy: Global Leaders Reach Historic Agreement",
        image: "/placeholder.svg?height=200&width=300",
        author: "Emma Rodriguez",
        readTime: "6 min read",
        isPremium: false,
      },
      {
        title: "Trade Wars: Economic Impact on Global Markets",
        image: "/placeholder.svg?height=200&width=300",
        author: "James Wilson",
        readTime: "5 min read",
        isPremium: true,
      },
    ],
    moreArticles: [
      {
        title: "Congressional Budget Negotiations Enter Critical Phase",
        excerpt:
          "Lawmakers face deadline pressure as partisan divisions threaten government funding and key policy initiatives.",
        author: "Political Analyst",
        role: "Forbes Staff",
        timeAgo: "30 minutes ago",
        image: "/placeholder.svg?height=150&width=200",
      },
    ],
  },
  health: {
    name: "Health",
    color: "purple",
    tags: ["Medicine", "Wellness", "Mental Health", "Biotech", "Pharmaceuticals", "Healthcare"],
    featuredArticle: {
      title: "Revolutionary Gene Therapy Shows 95% Success Rate in Clinical Trials",
      excerpt:
        "Breakthrough treatment for rare genetic disorders offers new hope for millions of patients worldwide with unprecedented results.",
      image: "/placeholder.svg?height=400&width=600",
      author: "Dr. Lisa Chang",
      readTime: "8 min read",
      publishedAt: "2024-01-11",
      isPremium: true,
    },
    sidebarArticles: [
      {
        title: "Mental Health: Digital Therapy Apps Show Promise",
        image: "/placeholder.svg?height=200&width=300",
        author: "Dr. Mark Stevens",
        readTime: "5 min read",
        isPremium: false,
      },
      {
        title: "Longevity Research: Scientists Extend Lifespan in Trials",
        image: "/placeholder.svg?height=200&width=300",
        author: "Dr. Anna Kim",
        readTime: "7 min read",
        isPremium: true,
      },
    ],
    moreArticles: [
      {
        title: "FDA Approves Groundbreaking Alzheimer's Treatment",
        excerpt:
          "New drug shows significant cognitive improvement in early-stage patients, marking major breakthrough in neurodegenerative disease treatment.",
        author: "Medical Reporter",
        role: "Forbes Staff",
        timeAgo: "45 minutes ago",
        image: "/placeholder.svg?height=150&width=200",
      },
    ],
  },
  technology: {
    name: "Technology",
    color: "indigo",
    tags: ["AI", "Mobile", "Software", "Hardware", "Startups", "Big Tech"],
    featuredArticle: {
      title: "Apple's Next-Gen Chip Architecture Promises 50% Performance Boost",
      excerpt:
        "Revolutionary silicon design could reshape the entire semiconductor industry and mobile computing landscape with unprecedented efficiency.",
      image: "/placeholder.svg?height=400&width=600",
      author: "Tech Insider",
      readTime: "6 min read",
      publishedAt: "2024-01-10",
      isPremium: false,
    },
    sidebarArticles: [
      {
        title: "5G Networks: Global Rollout Accelerates Despite Challenges",
        image: "/placeholder.svg?height=200&width=300",
        author: "Network Expert",
        readTime: "4 min read",
        isPremium: false,
      },
      {
        title: "Autonomous Vehicles: Tesla's Latest Self-Driving Update",
        image: "/placeholder.svg?height=200&width=300",
        author: "Auto Analyst",
        readTime: "8 min read",
        isPremium: true,
      },
    ],
    moreArticles: [
      {
        title: "Meta Unveils Next-Generation VR Headset with Advanced Features",
        excerpt:
          "New virtual reality device promises enhanced immersion and productivity capabilities for both consumers and enterprise users.",
        author: "VR Specialist",
        role: "Forbes Staff",
        timeAgo: "1 hour ago",
        image: "/placeholder.svg?height=150&width=200",
      },
    ],
  },
}

export function CategoryPage({ category }: CategoryPageProps) {
  const data = categoryData[category as keyof typeof categoryData]

  if (!data) {
    return <div>Category not found</div>
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Breadcrumb */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
              SITEVERSITY
            </Link>
            <span>›</span>
            <span className="text-gray-900 dark:text-white font-medium">{data.name}</span>
          </div>
        </div>
      </div>

      {/* Category Header */}
      <div className="border-b-2 border-gray-900 dark:border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white font-serif">{data.name}</h1>
              <FaArrowRight className="text-gray-600 dark:text-gray-400" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Category Tags */}
      <div className="bg-blue-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-1 overflow-x-auto">
            <span className="bg-blue-800 px-3 py-1 rounded text-sm font-medium whitespace-nowrap">SITEVERSITY</span>
            <span className="text-blue-200">›</span>
            <span className="bg-blue-700 px-3 py-1 rounded text-sm font-medium whitespace-nowrap uppercase">
              {data.name}
            </span>
            {data.tags.map((tag) => (
              <span key={tag} className="bg-blue-500 px-3 py-1 rounded text-sm whitespace-nowrap">
                {tag}
              </span>
            ))}
            <span className="bg-blue-500 px-3 py-1 rounded text-sm whitespace-nowrap">More</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Article */}
          <div className="lg:col-span-2">
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden mb-6">
                <Image
                  src={data.featuredArticle.image || "/placeholder.svg"}
                  alt={data.featuredArticle.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {data.featuredArticle.isPremium && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold">PREMIUM</span>
                  </div>
                )}
              </div>

              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4 font-serif group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                {data.featuredArticle.title}
              </h2>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {data.featuredArticle.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400">
                  <span className="font-medium">By {data.featuredArticle.author}</span>
                  <span>•</span>
                  <span>Forbes Staff</span>
                </div>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200">
                  <FaBookmark className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400" />
                </button>
              </div>
            </motion.article>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {data.sidebarArticles.map((article, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden mb-4">
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {article.isPremium && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold">PREMIUM</span>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-serif group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-3">
                  {article.title}
                </h3>

                <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400">
                  <span>By {article.author}</span>
                  <span>•</span>
                  <span>Forbes Staff</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* More From Category */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 pt-16 border-t border-gray-200 dark:border-gray-700"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 font-serif">More From {data.name}</h2>

          <div className="space-y-8">
            {data.moreArticles.map((article, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex space-x-6 group cursor-pointer pb-8 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                    {article.isCouncilPost && (
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                        COUNCIL POST
                      </span>
                    )}
                    <span>{article.timeAgo}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-serif group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{article.excerpt}</p>

                  <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400">
                    <span>By {article.author}</span>
                    <span>•</span>
                    <span>{article.role}</span>
                  </div>
                </div>

                <div className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200 self-start">
                  <FaBookmark className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400" size={16} />
                </button>
              </motion.article>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  )
}
