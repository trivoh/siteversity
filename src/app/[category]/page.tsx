import { Suspense } from "react"
import { CategoryPage } from "../components/category/CategoryPage"
import { CategoryPageSkeleton } from "../components/ui/skeletons"
import { notFound } from "next/navigation"

const validCategories = ["money", "innovation", "lifestyle", "politics", "health", "technology"]

interface CategoryPageProps {
  params: {
    category: string
  }
}

export default function Category({ params }: CategoryPageProps) {
  if (!validCategories.includes(params.category)) {
    notFound()
  }

  return (
    <div className="pt-16 lg:pt-20">
      <Suspense fallback={<CategoryPageSkeleton />}>
        <CategoryPage category={params.category} />
      </Suspense>
    </div>
  )
}

export function generateStaticParams() {
  return validCategories.map((category) => ({
    category,
  }))
}

// SEO Metadata
export async function generateMetadata({ params }: CategoryPageProps) {
  const category = params.category
  const categoryName = category.charAt(0).toUpperCase() + category.slice(1)

  return {
    title: `${categoryName} - Professional Insights | Siteversity`,
    description: `Stay updated with the latest ${categoryName.toLowerCase()} news, analysis, and expert insights. Professional journalism you can trust.`,
    keywords: [
      `${categoryName.toLowerCase()} news`,
      `${categoryName.toLowerCase()} analysis`,
      "professional journalism",
      "expert insights",
    ],
    openGraph: {
      title: `${categoryName} - Professional Insights | Siteversity`,
      description: `Latest ${categoryName.toLowerCase()} news and expert analysis`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${categoryName} - Professional Insights | Siteversity`,
      description: `Latest ${categoryName.toLowerCase()} news and expert analysis`,
    },
  }
}
