import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoUploadForm } from "@/components/video-upload-form"

export default function SpicyTubeUploadVideoPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <div className="pt-20">
        <VideoUploadForm />
      </div>
      <Footer />
    </div>
  )
}
