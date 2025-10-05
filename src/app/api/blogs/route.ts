import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { BlogPost } from "@/lib/models/Blog"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const category = searchParams.get("category")
    const status = searchParams.get("status")
    const author = searchParams.get("author")
    const search = searchParams.get("search")
    const featured = searchParams.get("featured")
    const sortBy = searchParams.get("sortBy") || "createdAt"
    const sortOrder = searchParams.get("sortOrder") || "desc"

    const db = await getDatabase()
    const collection = db.collection<BlogPost>("blogs")

    // Build filter query
    const filter: any = {}

    if (category) filter.category = category
    if (status) filter.status = status
    if (author) filter["author.name"] = author
    if (featured) filter.featured = featured === "true"
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
        { "author.name": { $regex: search, $options: "i" } },
      ]
    }

    // Get total count
    const total = await collection.countDocuments(filter)

    // Get blogs with pagination
    const blogs = await collection
      .find(filter)
      .sort({ [sortBy]: sortOrder === "desc" ? -1 : 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray()

    return NextResponse.json({
      blogs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching blogs:", error)
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const db = await getDatabase()
    const collection = db.collection<BlogPost>("blogs")

    // Generate slug from title
    const slug = body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    // Calculate read time (average 200 words per minute)
    const wordCount = body.content.replace(/<[^>]*>/g, "").split(/\s+/).length
    const readTime = Math.ceil(wordCount / 200)

    const blogPost: Omit<BlogPost, "_id"> = {
      ...body,
      slug,
      readTime,
      views: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      publishedAt: body.status === "published" ? new Date() : undefined,
    }

    const result = await collection.insertOne(blogPost)

    return NextResponse.json({
      success: true,
      id: result.insertedId,
      blog: { ...blogPost, _id: result.insertedId },
    })
  } catch (error) {
    console.error("Error creating blog:", error)
    return NextResponse.json({ error: "Failed to create blog" }, { status: 500 })
  }
}
