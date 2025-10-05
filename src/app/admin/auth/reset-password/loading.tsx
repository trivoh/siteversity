import { LoadingSpinner } from "@/app/components/ui/LoadingSpinner"

export default function ResetPasswordLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner />
        <p className="text-white mt-4">Loading reset password form...</p>
      </div>
    </div>
  )
}
