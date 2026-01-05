import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Coins, Flame } from "lucide-react"

export default function SpicyCoinsLoading() {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-8">
          <Coins className="h-16 w-16 text-gold-500 animate-spin mx-auto" />
          <Flame className="h-8 w-8 text-red-500 absolute top-0 right-0 animate-pulse" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Carregando SpicyCoins</h2>
        <p className="text-gray-400">Preparando sua carteira digital...</p>
      </div>
      <div className="container mx-auto max-w-6xl mt-12">
        {/* Header Skeleton */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Skeleton className="h-8 w-8 rounded-full bg-dark-800" />
            <Skeleton className="h-8 w-48 bg-dark-800" />
            <Skeleton className="h-6 w-24 bg-dark-800" />
          </div>
          <Skeleton className="h-4 w-96 bg-dark-800" />
        </div>

        {/* Tabs Skeleton */}
        <div className="mb-8">
          <div className="grid grid-cols-4 gap-2 bg-dark-800 p-1 rounded-lg">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-10 bg-dark-700" />
            ))}
          </div>
        </div>

        {/* Balance Card Skeleton */}
        <Card className="bg-dark-800 border-gray-700 mb-6">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <Skeleton className="h-12 w-12 rounded-full mx-auto bg-dark-700" />
              <Skeleton className="h-12 w-64 mx-auto bg-dark-700" />
              <Skeleton className="h-6 w-32 mx-auto bg-dark-700" />
              <Skeleton className="h-12 w-48 mx-auto bg-dark-700" />
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="bg-dark-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-20 bg-dark-700" />
                    <Skeleton className="h-8 w-24 bg-dark-700" />
                  </div>
                  <Skeleton className="h-8 w-8 rounded bg-dark-700" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Usage Options Skeleton */}
        <Card className="bg-dark-800 border-gray-700 mb-6">
          <CardHeader>
            <Skeleton className="h-6 w-48 bg-dark-700" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-4 w-full mb-6 bg-dark-700" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="bg-dark-700 border-gray-600">
                  <CardContent className="p-4 text-center">
                    <Skeleton className="h-12 w-12 rounded-full mx-auto mb-3 bg-dark-600" />
                    <Skeleton className="h-4 w-24 mx-auto mb-1 bg-dark-600" />
                    <Skeleton className="h-3 w-32 mx-auto bg-dark-600" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions Skeleton */}
        <Card className="bg-dark-800 border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Skeleton className="h-6 w-48 bg-dark-700" />
              <Skeleton className="h-8 w-20 bg-dark-700" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-4 w-4 rounded bg-dark-600" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-48 bg-dark-600" />
                      <Skeleton className="h-3 w-24 bg-dark-600" />
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    <Skeleton className="h-4 w-16 bg-dark-600" />
                    <Skeleton className="h-5 w-20 bg-dark-600" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
