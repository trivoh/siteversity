import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const usersCollection = db.collection("users")
    const blogsCollection = db.collection("blogs")

    const user = await usersCollection.findOne({ _id: new ObjectId(session.user.id) })
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Get reading list blogs
    const readingListBlogs = await blogsCollection
      .find({
        _id: { $in: user.readingList?.map((id: string) => new ObjectId(id)) || [] },
        status: "published",
      })
      .toArray()

    return NextResponse.json({ readingListBlogs })
  } catch (error) {
    console.error("Get reading list error:", error)
    return NextResponse.json({ error: "Failed to get reading list" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { blogId } = await request.json()
    if (!blogId) {
      return NextResponse.json({ error: "Blog ID is required" }, { status: 400 })
    }

    const db = await getDatabase()
    const usersCollection = db.collection("users")

    // Add to reading list
    await usersCollection.updateOne(
      { _id: new ObjectId(session.user.id) },
      {
        $addToSet: { readingList: blogId },
        $set: { updatedAt: new Date() },
      },
    )

    return NextResponse.json({ success: true, message: "Added to reading list" })
  } catch (error) {
    console.error("Add to reading list error:", error)
    return NextResponse.json({ error: "Failed to add to reading list" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const blogId = searchParams.get("blogId")

    if (!blogId) {
      return NextResponse.json({ error: "Blog ID is required" }, { status: 400 })
    }

    const db = await getDatabase()
    const usersCollection = db.collection("users")

    // Remove from reading list
   await usersCollection.updateOne(
  { _id: new ObjectId(session.user.id) },
  {
    $pull: { readingList: new ObjectId(blogId) } as any,
    $set: { updatedAt: new Date() },
  },
)


    return NextResponse.json({ success: true, message: "Removed from reading list" })
  } catch (error) {
    console.error("Remove from reading list error:", error)
    return NextResponse.json({ error: "Failed to remove from reading list" }, { status: 500 })
  }
}
