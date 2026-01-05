import ReferralSystem from "@/components/referral-system"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Indique & Ganhe - SpicyModels",
  description:
    "Ganhe SpicyCoins indicando novos usuários para a SpicyModels. Sistema de recompensas com múltiplos níveis e benefícios exclusivos.",
  keywords: "indicação, referral, ganhar dinheiro, spicycoins, afiliados",
}

export default function IndicateEarnPage() {
  return <ReferralSystem />
}
