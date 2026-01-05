import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { GoLiveInterface } from "@/components/go-live-interface"

export default function SpicyTubeGoLivePage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <div className="pt-20">
        <GoLiveInterface />
      </div>
      <Footer />
    </div>
  )
}
