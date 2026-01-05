import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ExploreInterface } from "@/components/explore-interface"

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <ExploreInterface />
      <Footer />
    </div>
  )
}
