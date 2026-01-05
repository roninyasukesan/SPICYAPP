import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoRoom } from "@/components/video-room"

interface VideoRoomPageProps {
  params: {
    id: string
  }
}

export default function VideoRoomPage({ params }: VideoRoomPageProps) {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <VideoRoom roomId={params.id} />
      <Footer />
    </div>
  )
}
