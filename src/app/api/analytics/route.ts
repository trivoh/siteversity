import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { BlogPost, BlogAnalytics } from "@/lib/models/Blog"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")
    const author = searchParams.get("author")

    const db = await getDatabase()
    const collection = db.collection<BlogPost>("blogs")

    // Build date filter
    const dateFilter: any = {}
    if (startDate || endDate) {
      dateFilter.createdAt = {}
      if (startDate) dateFilter.createdAt.$gte = new Date(startDate)
      if (endDate) dateFilter.createdAt.$lte = new Date(endDate)
    }

    // Build author filter
    const authorFilter = author ? { "author.name": author } : {}

    // Combine filters
    const filter = { ...dateFilter, ...authorFilter }

    // Get total counts
    const totalBlogs = await collection.countDocuments(filter)
    const publishedBlogs = await collection.countDocuments({ ...filter, status: "published" })
    const draftBlogs = await collection.countDocuments({ ...filter, status: "draft" })

    // Get total views
    const viewsResult = await collection
      .aggregate([{ $match: filter }, { $group: { _id: null, totalViews: { $sum: "$views" } } }])
      .toArray()
    const totalViews = viewsResult[0]?.totalViews || 0

    // Get category stats
    const categoryStats = await collection
      .aggregate([
        { $match: filter },
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
            views: { $sum: "$views" },
          },
        },
        {
          $project: {
            category: "$_id",
            count: 1,
            views: 1,
            _id: 0,
          },
        },
        { $sort: { count: -1 } },
      ])
      .toArray()

    // Get author stats
    const authorStats = await collection
      .aggregate([
        { $match: filter },
        {
          $group: {
            _id: "$author.name",
            count: { $sum: 1 },
            views: { $sum: "$views" },
          },
        },
        {
          $project: {
            author: "$_id",
            count: 1,
            views: 1,
            _id: 0,
          },
        },
        { $sort: { count: -1 } },
      ])
      .toArray()

    // Get monthly stats
    const monthlyStats = await collection
      .aggregate([
        { $match: filter },
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            count: { $sum: 1 },
            views: { $sum: "$views" },
          },
        },
        {
          $project: {
            month: {
              $concat: [{ $toString: "$_id.year" }, "-", { $toString: "$_id.month" }],
            },
            count: 1,
            views: 1,
            _id: 0,
          },
        },
        { $sort: { month: -1 } },
        { $limit: 12 },
      ])
      .toArray()

    // Get recent blogs
    const recentBlogs = await collection.find(filter).sort({ createdAt: -1 }).limit(5).toArray()

    const analytics: BlogAnalytics = {
      totalBlogs,
      publishedBlogs,
      draftBlogs,
      totalViews,
      categoryStats,
      authorStats,
      monthlyStats,
      recentBlogs,
    }

    return NextResponse.json(analytics)
  } catch (error) {
    console.error("Error fetching analytics:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
