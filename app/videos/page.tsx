import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideosInterface } from "@/components/videos-interface"

export default function VideosPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <VideosInterface />
      <Footer />
    </div>
  )
}
