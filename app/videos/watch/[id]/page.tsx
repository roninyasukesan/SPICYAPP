import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoPlayer } from "@/components/video-player"

interface VideoWatchPageProps {
  params: {
    id: string
  }
}

export default function VideoWatchPage({ params }: VideoWatchPageProps) {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <VideoPlayer videoId={params.id} />
      <Footer />
    </div>
  )
}
