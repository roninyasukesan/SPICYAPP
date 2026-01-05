import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VideoUploadForm } from "@/components/video-upload-form"

export default function VideoUploadPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <VideoUploadForm />
      <Footer />
    </div>
  )
}
