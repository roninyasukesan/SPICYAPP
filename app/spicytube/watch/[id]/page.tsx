import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoPlayer } from "@/components/video-player"

interface SpicyTubeWatchPageProps {
  params: {
    id: string
  }
}

export default function SpicyTubeWatchPage({ params }: SpicyTubeWatchPageProps) {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <VideoPlayer videoId={params.id} />
      <Footer />
    </div>
  )
}
