import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SpicyTubeInterface } from "@/components/spicytube-interface"

export default function SpicyTubePage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <SpicyTubeInterface />
      <Footer />
    </div>
  )
}
