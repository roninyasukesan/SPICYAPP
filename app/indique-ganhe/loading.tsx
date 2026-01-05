import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-8">
      <div className="container mx-auto px-4">
        {/* Header Skeleton */}
        <div className="text-center mb-8">
          <Skeleton className="h-12 w-96 mx-auto mb-4 bg-gray-800" />
          <Skeleton className="h-6 w-[600px] mx-auto bg-gray-800" />
        </div>

        {/* Tabs Skeleton */}
        <div className="mb-8">
          <Skeleton className="h-12 w-full bg-gray-800" />
        </div>

        {/* Content Skeleton */}
        <div className="space-y-6">
          <Skeleton className="h-48 w-full bg-gray-800" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-32 bg-gray-800" />
            <Skeleton className="h-32 bg-gray-800" />
            <Skeleton className="h-32 bg-gray-800" />
          </div>
        </div>
      </div>
    </div>
  )
}
