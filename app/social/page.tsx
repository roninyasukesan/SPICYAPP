import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SocialFeed } from "@/components/social-feed"

export default function SocialPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <SocialFeed />
      <Footer />
    </div>
  )
}
