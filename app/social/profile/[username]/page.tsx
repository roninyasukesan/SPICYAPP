import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SocialProfile } from "@/components/social-profile"

interface SocialProfilePageProps {
  params: {
    username: string
  }
}

export default function SocialProfilePage({ params }: SocialProfilePageProps) {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <SocialProfile username={params.username} />
      <Footer />
    </div>
  )
}
