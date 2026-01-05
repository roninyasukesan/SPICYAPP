import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CamChatInterface } from "@/components/cam-chat-interface"

export default function CamChatPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <CamChatInterface />
      <Footer />
    </div>
  )
}
