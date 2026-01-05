import { UnifiedModelProfile } from "@/components/unified-model-profile"
import { RealTimeChat } from "@/components/real-time-chat"
import { ReviewSystem } from "@/components/review-system"
import { BookingSystem } from "@/components/booking-system"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ProfilePageProps {
  params: {
    id: string
  }
  searchParams: {
    view?: "profile" | "chat" | "booking" | "reviews"
    platform?: "luxuryEscort" | "contentCreator" | "spicyTube"
  }
}

export default function ProfilePage({ params, searchParams }: ProfilePageProps) {
  const { id } = params
  const { view = "profile", platform = "luxuryEscort" } = searchParams

  // Mock user type - in real app, this would come from authentication
  const userType: "client" | "model" | "admin" = "client"
  const currentUserId = "client1"

  return (
    <div className="min-h-screen bg-dark-950">
      <div className="container mx-auto px-4 py-8">
        <Tabs value={view} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-dark-800 border-gray-700 mb-8">
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="booking">Agendamento</TabsTrigger>
            <TabsTrigger value="reviews">Avaliações</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <UnifiedModelProfile modelId={id} viewerType={userType} />
          </TabsContent>

          <TabsContent value="chat">
            <div className="max-w-4xl mx-auto">
              <RealTimeChat conversationId="1" currentUserId={currentUserId} userType={userType} />
            </div>
          </TabsContent>

          <TabsContent value="booking">
            <BookingSystem
              model={
                {
                  id,
                  personalInfo: {
                    artisticName: "Isabella Rossi",
                    age: 25,
                    dateOfBirth: "1999-03-15",
                    nationality: "Brasileira",
                    languages: ["Português", "Inglês", "Espanhol", "Francês"],
                    location: {
                      country: "Brasil",
                      state: "São Paulo",
                      city: "São Paulo",
                      neighborhood: "Jardins",
                    },
                  },
                  platforms: {
                    luxuryEscort: {
                      active: true,
                      services: ["Jantar", "Eventos", "Viagens", "Companhia"],
                      rates: {
                        hourly: 800,
                        overnight: 3000,
                        weekend: 8000,
                        travel: 1200,
                        events: 1500,
                      },
                      availability: {
                        schedule: {},
                        timezone: "America/Sao_Paulo",
                        advanceNotice: 24,
                        minimumBooking: 2,
                      },
                      preferences: {
                        clientele: ["Executivos", "Empresários"],
                        locations: ["Hotel", "Residência", "Eventos"],
                        outcall: true,
                        incall: true,
                        travel: true,
                        discretionLevel: "high",
                      },
                      policies: {
                        cancellation: "24h de antecedência",
                        deposit: 30,
                        screening: true,
                        references: true,
                        paymentMethods: ["PIX", "Dinheiro", "Cartão"],
                      },
                    },
                    contentCreator: {
                      active: true,
                      username: "isabella_goddess",
                      categories: ["Sensual", "Artístico", "Fetiche"],
                      tags: ["Morena", "Tatuada", "Alternativa"],
                      subscription: {
                        monthly: 29.99,
                        yearly: 299.99,
                        lifetime: 999.99,
                      },
                      customContent: {
                        enabled: true,
                        basePrice: 50,
                        deliveryTime: "24-48h",
                      },
                      tips: {
                        enabled: true,
                        minimum: 5,
                        suggested: [10, 25, 50, 100],
                      },
                      liveShows: {
                        enabled: true,
                        pricePerMinute: 3.99,
                        minimumDuration: 10,
                      },
                      messaging: {
                        enabled: true,
                        pricePerMessage: 2.99,
                        responseTime: "1-2h",
                      },
                    },
                    spicyTube: {
                      active: true,
                      channelName: "Isabella Channel",
                      monetization: {
                        adsEnabled: true,
                        subscriptionRequired: false,
                        tipJar: true,
                        premiumContent: true,
                      },
                      streaming: {
                        equipment: {
                          camera: "Canon EOS R6",
                          microphone: "Rode VideoMic",
                          lighting: "Softbox LED",
                          software: "OBS Studio",
                        },
                        schedule: {},
                        categories: ["Lifestyle", "Fashion", "Adult"],
                      },
                    },
                  },
                } as any
              }
              userType={userType}
              platform={platform}
            />
          </TabsContent>

          <TabsContent value="reviews">
            <ReviewSystem modelId={id} userType={userType} canReview={userType === "client"} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
