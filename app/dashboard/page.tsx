import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DashboardInterface } from "@/components/dashboard-interface"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <DashboardInterface />
      <Footer />
    </div>
  )
}
