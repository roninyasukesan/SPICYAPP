import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MessagesInterface } from "@/components/messages-interface"

export default function MessagesPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <MessagesInterface />
      <Footer />
    </div>
  )
}
