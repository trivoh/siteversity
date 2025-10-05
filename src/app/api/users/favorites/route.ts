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

    // Get favorite blogs
    const favoriteBlogs = await blogsCollection
      .find({
        _id: { $in: user.favoriteBlogs?.map((id: string) => new ObjectId(id)) || [] },
        status: "published",
      })
      .toArray()

    return NextResponse.json({ favoriteBlogs })
  } catch (error) {
    console.error("Get favorites error:", error)
    return NextResponse.json({ error: "Failed to get favorites" }, { status: 500 })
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

    // Add to favorites
    await usersCollection.updateOne(
      { _id: new ObjectId(session.user.id) },
      {
        $addToSet: { favoriteBlogs: blogId },
        $set: { updatedAt: new Date() },
      },
    )

    return NextResponse.json({ success: true, message: "Added to favorites" })
  } catch (error) {
    console.error("Add to favorites error:", error)
    return NextResponse.json({ error: "Failed to add to favorites" }, { status: 500 })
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

   await usersCollection.updateOne(
  { _id: new ObjectId(session.user.id) },
  {
    $pull: { favoriteBlogs: new ObjectId(blogId) } as any,
    $set: { updatedAt: new Date() },
  },
)


    return NextResponse.json({ success: true, message: "Removed from favorites" })
  } catch (error) {
    console.error("Remove from favorites error:", error)
    return NextResponse.json({ error: "Failed to remove from favorites" }, { status: 500 })
  }
}
