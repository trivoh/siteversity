import { BlogEditor } from "../components/BlogEditor"

export default function NewBlogPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">Create New Blog Post</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Write and publish your next amazing blog post with our professional editor.
        </p>
      </div>
      <BlogEditor />
    </div>
  )
}
