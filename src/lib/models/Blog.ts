import type { ObjectId } from "mongodb"

export interface BlogPost {
  _id?: ObjectId
  title: string
  slug: string
  excerpt: string
  content: string
  featuredImage: string
  featuredImagePublicId?: string
  category: "money" | "innovation" | "lifestyle" | "politics" | "health" | "technology"
  author: {
    name: string
    role: string
    avatar?: string
  }
  status: "draft" | "published"
  featured: boolean
  seo: {
    metaTitle: string
    metaDescription: string
    keywords: string[]
    canonicalUrl?: string
  }
  readTime: number
  views: number
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
  tags: string[]
}

export interface BlogAnalytics {
  totalBlogs: number
  publishedBlogs: number
  draftBlogs: number
  totalViews: number
  categoryStats: {
    category: string
    count: number
    views: number
  }[]
  authorStats: {
    author: string
    count: number
    views: number
  }[]
  monthlyStats: {
    month: string
    count: number
    views: number
  }[]
  recentBlogs: BlogPost[]
}

export const AUTHORS = [
  { name: "Arslan", role: "Editor-in-Chief", avatar: "/avatars/arslan.jpg" },
  { name: "Siteversity Team", role: "Editorial Team", avatar: "/avatars/team.jpg" },
  { name: "Guest Writer", role: "Contributor", avatar: "/avatars/guest.jpg" },
  { name: "Tech Expert", role: "Technology Specialist", avatar: "/avatars/tech.jpg" },
  { name: "Health Specialist", role: "Medical Expert", avatar: "/avatars/health.jpg" },
]

export const CATEGORIES = [
  { value: "money", label: "Money", color: "orange" },
  { value: "innovation", label: "Innovation", color: "blue" },
  { value: "lifestyle", label: "Lifestyle", color: "green" },
  { value: "politics", label: "Politics", color: "red" },
  { value: "health", label: "Health", color: "purple" },
  { value: "technology", label: "Technology", color: "indigo" },
]
