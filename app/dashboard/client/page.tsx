import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DashboardInterface } from "@/components/dashboard-interface"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

function ClientGuard() {
  "use client"
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoading) return
    if (!isAuthenticated) {
      router.replace("/auth/login")
      return
    }
    const role = (user as any)?.userType ?? (user as any)?.user_type
    if (role !== "client") {
      router.replace("/dashboard")
    }
  }, [isAuthenticated, isLoading, router, user])

  if (!isAuthenticated || !user) return null
  return <DashboardInterface />
}

export default function ClientDashboardPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <ClientGuard />
      <Footer />
    </div>
  )
}

