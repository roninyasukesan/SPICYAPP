import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoRoom } from "@/components/video-room"

interface SpicyTubeLivePageProps {
  params: {
    id: string
  }
}

export default function SpicyTubeLivePage({ params }: SpicyTubeLivePageProps) {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <VideoRoom roomId={params.id} />
      <Footer />
    </div>
  )
}
