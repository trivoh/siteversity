import { Suspense } from "react"
import  ForbesHomepage  from "@/app/components/home/ForbesHomepage"
import { LoadingSpinner } from "./components/ui/LoadingSpinner"
 
export default function HomePage() {
  return (
    <div className="pt-16 lg:pt-20">
      <Suspense fallback={<LoadingSpinner />}>
        <ForbesHomepage />
      </Suspense>
    </div>
  )
}
