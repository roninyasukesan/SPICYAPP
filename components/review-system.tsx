"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, ThumbsUp, ThumbsDown, Flag, CheckCircle, MessageCircle, Award, TrendingUp } from "lucide-react"
import type { ModelReview } from "@/types/unified-profile"

interface ReviewSystemProps {
  modelId: string
  userType: "model" | "client" | "admin"
  canReview?: boolean
}

interface ReviewFormData {
  rating: number
  title: string
  comment: string
  pros: string[]
  cons: string[]
  serviceType: string
  platform: "luxuryEscort" | "contentCreator" | "spicyTube"
  wouldRecommend: boolean
}

// Mock data expandido
const mockReviews: ModelReview[] = [
  {
    id: "1",
    modelId: "1",
    clientId: "client1",
    clientName: "João S.",
    platform: "luxuryEscort",
    serviceType: "Jantar",
    rating: 5,
    title: "Experiência excepcional",
    comment:
      "Isabella é uma pessoa incrível, muito educada e elegante. O jantar foi perfeito, conversa fluiu naturalmente e ela demonstrou muito conhecimento sobre diversos assuntos. Pontualidade impecável e discrição total. Recomendo sem hesitação!",
    pros: ["Pontualidade", "Elegância", "Conversação inteligente", "Discrição"],
    cons: [],
    wouldRecommend: true,
    isVerified: true,
    date: "2024-01-10",
    helpful: 12,
    reported: false,
    response: {
      text: "Muito obrigada pelo feedback! Foi um prazer conhecê-lo e espero nos encontrarmos novamente em breve.",
      date: "2024-01-11",
    },
  },
  {
    id: "2",
    modelId: "1",
    clientId: "client2",
    clientName: "Carlos M.",
    platform: "contentCreator",
    serviceType: "Conteúdo Personalizado",
    rating: 5,
    title: "Conteúdo de alta qualidade",
    comment:
      "Solicitei um conteúdo personalizado e fiquei impressionado com a qualidade e criatividade. Entrega foi rápida e exatamente como solicitado. Comunicação excelente durante todo o processo.",
    pros: ["Qualidade excepcional", "Rapidez na entrega", "Criatividade", "Comunicação clara"],
    cons: [],
    wouldRecommend: true,
    isVerified: true,
    date: "2024-01-08",
    helpful: 8,
    reported: false,
  },
  {
    id: "3",
    modelId: "1",
    clientId: "client3",
    clientName: "Roberto L.",
    platform: "spicyTube",
    serviceType: "Live Stream",
    rating: 4,
    title: "Ótima interação ao vivo",
    comment:
      "Participei de algumas lives e sempre muito interativa. Responde aos comentários e cria um ambiente descontraído. Qualidade de vídeo e áudio muito boa.",
    pros: ["Interatividade", "Qualidade técnica", "Carisma"],
    cons: ["Às vezes demora para começar"],
    wouldRecommend: true,
    isVerified: true,
    date: "2024-01-05",
    helpful: 6,
    reported: false,
  },
  {
    id: "4",
    modelId: "1",
    clientId: "client4",
    clientName: "André F.",
    platform: "luxuryEscort",
    serviceType: "Evento Corporativo",
    rating: 5,
    title: "Profissionalismo exemplar",
    comment:
      "Contratei Isabella para um evento corporativo importante e ela foi simplesmente perfeita. Soube se comportar adequadamente em todas as situações, conversou com todos os convidados de forma natural e elegante. Recebeu muitos elogios dos colegas.",
    pros: ["Profissionalismo", "Adaptabilidade", "Elegância", "Inteligência social"],
    cons: [],
    wouldRecommend: true,
    isVerified: true,
    date: "2024-01-03",
    helpful: 15,
    reported: false,
  },
  {
    id: "5",
    modelId: "1",
    clientId: "client5",
    clientName: "Miguel R.",
    platform: "contentCreator",
    serviceType: "Assinatura Mensal",
    rating: 4,
    title: "Conteúdo consistente e variado",
    comment:
      "Assinante há 3 meses e sempre satisfeito com a variedade e qualidade do conteúdo. Postagens regulares e sempre responde às mensagens. Único ponto é que às vezes demora um pouco para responder.",
    pros: ["Variedade de conteúdo", "Consistência", "Qualidade", "Interação"],
    cons: ["Tempo de resposta às vezes longo"],
    wouldRecommend: true,
    isVerified: true,
    date: "2024-01-01",
    helpful: 9,
    reported: false,
  },
]

export function ReviewSystem({ modelId, userType, canReview = false }: ReviewSystemProps) {
  const [reviews, setReviews] = useState<ModelReview[]>(mockReviews)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [sortBy, setSortBy] = useState<"recent" | "rating" | "helpful">("recent")
  const [filterBy, setFilterBy] = useState<"all" | "luxuryEscort" | "contentCreator" | "spicyTube">("all")
  const [reviewForm, setReviewForm] = useState<ReviewFormData>({
    rating: 0,
    title: "",
    comment: "",
    pros: [],
    cons: [],
    serviceType: "",
    platform: "luxuryEscort",
    wouldRecommend: true,
  })

  // Estatísticas das avaliações
  const totalReviews = reviews.length
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => Math.floor(r.rating) === rating).length,
    percentage: (reviews.filter((r) => Math.floor(r.rating) === rating).length / totalReviews) * 100,
  }))

  const platformStats = {
    luxuryEscort: reviews.filter((r) => r.platform === "luxuryEscort").length,
    contentCreator: reviews.filter((r) => r.platform === "contentCreator").length,
    spicyTube: reviews.filter((r) => r.platform === "spicyTube").length,
  }

  // Filtrar e ordenar avaliações
  const filteredReviews = reviews
    .filter((review) => filterBy === "all" || review.platform === filterBy)
    .sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating
        case "helpful":
          return b.helpful - a.helpful
        case "recent":
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime()
      }
    })

  const handleStarClick = (rating: number) => {
    setReviewForm((prev) => ({ ...prev, rating }))
  }

  const addPro = (pro: string) => {
    if (pro.trim() && !reviewForm.pros.includes(pro.trim())) {
      setReviewForm((prev) => ({
        ...prev,
        pros: [...prev.pros, pro.trim()],
      }))
    }
  }

  const addCon = (con: string) => {
    if (con.trim() && !reviewForm.cons.includes(con.trim())) {
      setReviewForm((prev) => ({
        ...prev,
        cons: [...prev.cons, con.trim()],
      }))
    }
  }

  const removePro = (index: number) => {
    setReviewForm((prev) => ({
      ...prev,
      pros: prev.pros.filter((_, i) => i !== index),
    }))
  }

  const removeCon = (index: number) => {
    setReviewForm((prev) => ({
      ...prev,
      cons: prev.cons.filter((_, i) => i !== index),
    }))
  }

  const submitReview = () => {
    if (reviewForm.rating === 0 || !reviewForm.title.trim() || !reviewForm.comment.trim()) {
      return
    }

    const newReview: ModelReview = {
      id: Date.now().toString(),
      modelId,
      clientId: "current_user",
      clientName: "Você",
      platform: reviewForm.platform,
      serviceType: reviewForm.serviceType,
      rating: reviewForm.rating,
      title: reviewForm.title,
      comment: reviewForm.comment,
      pros: reviewForm.pros,
      cons: reviewForm.cons,
      wouldRecommend: reviewForm.wouldRecommend,
      isVerified: true,
      date: new Date().toISOString().split("T")[0],
      helpful: 0,
      reported: false,
    }

    setReviews((prev) => [newReview, ...prev])
    setShowReviewForm(false)
    setReviewForm({
      rating: 0,
      title: "",
      comment: "",
      pros: [],
      cons: [],
      serviceType: "",
      platform: "luxuryEscort",
      wouldRecommend: true,
    })
  }

  const markHelpful = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((review) => (review.id === reviewId ? { ...review, helpful: review.helpful + 1 } : review)),
    )
  }

  return (
    <div className="space-y-6">
      {/* Resumo das Avaliações */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Estatísticas Gerais */}
        <Card className="bg-dark-800 border-gray-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-center">Avaliação Geral</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-4xl font-bold text-white mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex justify-center mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${
                    star <= Math.floor(averageRating) ? "text-yellow-400 fill-current" : "text-gray-600"
                  }`}
                />
              ))}
            </div>
            <div className="text-gray-400 text-sm">{totalReviews} avaliações</div>
            <div className="flex items-center justify-center mt-2 text-green-400 text-sm">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5% este mês
            </div>
          </CardContent>
        </Card>

        {/* Distribuição por Plataforma */}
        <Card className="bg-dark-800 border-gray-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-center">Por Plataforma</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Acompanhante</span>
              <Badge className="bg-gold-500/20 text-gold-400">{platformStats.luxuryEscort}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Conteúdo +18</span>
              <Badge className="bg-pink-500/20 text-pink-400">{platformStats.contentCreator}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">SpicyTube</span>
              <Badge className="bg-red-500/20 text-red-400">{platformStats.spicyTube}</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Distribuição de Estrelas */}
        <Card className="bg-dark-800 border-gray-700 md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-white">Distribuição de Avaliações</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-12">
                  <span className="text-gray-400 text-sm">{rating}</span>
                  <Star className="h-3 w-3 text-yellow-400 fill-current" />
                </div>
                <div className="flex-1 bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-gray-400 text-sm w-8">{count}</span>
                <span className="text-gray-400 text-sm w-12">{percentage.toFixed(0)}%</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Controles */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filterBy === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterBy("all")}
            className="border-gray-600"
          >
            Todas ({totalReviews})
          </Button>
          <Button
            variant={filterBy === "luxuryEscort" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterBy("luxuryEscort")}
            className="border-gray-600"
          >
            Acompanhante ({platformStats.luxuryEscort})
          </Button>
          <Button
            variant={filterBy === "contentCreator" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterBy("contentCreator")}
            className="border-gray-600"
          >
            Conteúdo ({platformStats.contentCreator})
          </Button>
          <Button
            variant={filterBy === "spicyTube" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterBy("spicyTube")}
            className="border-gray-600"
          >
            SpicyTube ({platformStats.spicyTube})
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-dark-800 border border-gray-600 rounded-md px-3 py-1 text-white text-sm"
          >
            <option value="recent">Mais Recentes</option>
            <option value="rating">Maior Avaliação</option>
            <option value="helpful">Mais Úteis</option>
          </select>

          {canReview && userType === "client" && (
            <Button onClick={() => setShowReviewForm(true)} className="bg-primary-600 hover:bg-primary-700">
              <Star className="h-4 w-4 mr-2" />
              Avaliar
            </Button>
          )}
        </div>
      </div>

      {/* Formulário de Avaliação */}
      {showReviewForm && (
        <Card className="bg-dark-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Deixe sua Avaliação</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Rating */}
            <div>
              <label className="text-white font-medium mb-2 block">Avaliação Geral</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} onClick={() => handleStarClick(star)} className="focus:outline-none">
                    <Star
                      className={`h-8 w-8 transition-colors ${
                        star <= reviewForm.rating
                          ? "text-yellow-400 fill-current"
                          : "text-gray-600 hover:text-yellow-400"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Platform and Service */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-white font-medium mb-2 block">Plataforma</label>
                <select
                  value={reviewForm.platform}
                  onChange={(e) => setReviewForm((prev) => ({ ...prev, platform: e.target.value as any }))}
                  className="w-full bg-dark-700 border border-gray-600 rounded-md px-3 py-2 text-white"
                >
                  <option value="luxuryEscort">Acompanhante de Luxo</option>
                  <option value="contentCreator">Criadora de Conteúdo</option>
                  <option value="spicyTube">SpicyTube</option>
                </select>
              </div>
              <div>
                <label className="text-white font-medium mb-2 block">Tipo de Serviço</label>
                <Input
                  value={reviewForm.serviceType}
                  onChange={(e) => setReviewForm((prev) => ({ ...prev, serviceType: e.target.value }))}
                  placeholder="Ex: Jantar, Conteúdo personalizado, Live stream..."
                  className="bg-dark-700 border-gray-600 text-white"
                />
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="text-white font-medium mb-2 block">Título da Avaliação</label>
              <Input
                value={reviewForm.title}
                onChange={(e) => setReviewForm((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Resuma sua experiência em poucas palavras"
                className="bg-dark-700 border-gray-600 text-white"
              />
            </div>

            {/* Comment */}
            <div>
              <label className="text-white font-medium mb-2 block">Comentário Detalhado</label>
              <Textarea
                value={reviewForm.comment}
                onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))}
                placeholder="Descreva sua experiência em detalhes..."
                rows={4}
                className="bg-dark-700 border-gray-600 text-white resize-none"
              />
            </div>

            {/* Pros and Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-white font-medium mb-2 block">Pontos Positivos</label>
                <div className="space-y-2">
                  <Input
                    placeholder="Digite um ponto positivo e pressione Enter"
                    className="bg-dark-700 border-gray-600 text-white"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addPro(e.currentTarget.value)
                        e.currentTarget.value = ""
                      }
                    }}
                  />
                  <div className="flex flex-wrap gap-1">
                    {reviewForm.pros.map((pro, index) => (
                      <Badge
                        key={index}
                        className="bg-green-500/20 text-green-400 border-green-500/30 cursor-pointer"
                        onClick={() => removePro(index)}
                      >
                        {pro} ×
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <label className="text-white font-medium mb-2 block">Pontos a Melhorar</label>
                <div className="space-y-2">
                  <Input
                    placeholder="Digite um ponto a melhorar e pressione Enter"
                    className="bg-dark-700 border-gray-600 text-white"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addCon(e.currentTarget.value)
                        e.currentTarget.value = ""
                      }
                    }}
                  />
                  <div className="flex flex-wrap gap-1">
                    {reviewForm.cons.map((con, index) => (
                      <Badge
                        key={index}
                        className="bg-red-500/20 text-red-400 border-red-500/30 cursor-pointer"
                        onClick={() => removeCon(index)}
                      >
                        {con} ×
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendation */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="recommend"
                checked={reviewForm.wouldRecommend}
                onChange={(e) => setReviewForm((prev) => ({ ...prev, wouldRecommend: e.target.checked }))}
                className="rounded border-gray-600 bg-dark-700"
              />
              <label htmlFor="recommend" className="text-white">
                Eu recomendaria esta modelo para outros clientes
              </label>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={submitReview}
                disabled={reviewForm.rating === 0 || !reviewForm.title.trim() || !reviewForm.comment.trim()}
                className="bg-primary-600 hover:bg-primary-700"
              >
                Publicar Avaliação
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowReviewForm(false)}
                className="border-gray-600 bg-transparent"
              >
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de Avaliações */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <Card key={review.id} className="bg-dark-800 border-gray-700">
            <CardContent className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-primary-600 text-white">{review.clientName[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">{review.clientName}</span>
                      {review.isVerified && <CheckCircle className="h-4 w-4 text-green-500" />}
                      <Badge
                        className={`text-xs ${
                          review.platform === "luxuryEscort"
                            ? "bg-gold-500/20 text-gold-400 border-gold-500/30"
                            : review.platform === "contentCreator"
                              ? "bg-pink-500/20 text-pink-400 border-pink-500/30"
                              : "bg-red-500/20 text-red-400 border-red-500/30"
                        }`}
                      >
                        {review.platform === "luxuryEscort"
                          ? "Acompanhante"
                          : review.platform === "contentCreator"
                            ? "Conteúdo"
                            : "SpicyTube"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <span>{review.serviceType}</span>
                      <span>•</span>
                      <span>{new Date(review.date).toLocaleDateString("pt-BR")}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating ? "text-yellow-400 fill-current" : "text-gray-600"
                        }`}
                      />
                    ))}
                  </div>
                  <Button variant="ghost" size="sm">
                    <Flag className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h4 className="text-white font-semibold text-lg">{review.title}</h4>
                <p className="text-gray-300 leading-relaxed">{review.comment}</p>

                {/* Pros and Cons */}
                {(review.pros.length > 0 || review.cons.length > 0) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {review.pros.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <ThumbsUp className="h-4 w-4 text-green-400" />
                          <span className="text-green-400 font-medium text-sm">Pontos Positivos</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {review.pros.map((pro, index) => (
                            <Badge key={index} className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                              {pro}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {review.cons.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <ThumbsDown className="h-4 w-4 text-red-400" />
                          <span className="text-red-400 font-medium text-sm">Pontos a Melhorar</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {review.cons.map((con, index) => (
                            <Badge key={index} className="bg-red-500/20 text-red-400 border-red-500/30 text-xs">
                              {con}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Recommendation */}
                {review.wouldRecommend && (
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-blue-400" />
                    <span className="text-blue-400 text-sm font-medium">Recomenda esta modelo</span>
                  </div>
                )}

                {/* Model Response */}
                {review.response && (
                  <div className="bg-dark-700 rounded-lg p-4 border-l-4 border-primary-500">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageCircle className="h-4 w-4 text-primary-400" />
                      <span className="text-primary-400 font-medium text-sm">Resposta da Modelo</span>
                      <span className="text-gray-400 text-xs">
                        {new Date(review.response.date).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm">{review.response.text}</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-700">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => markHelpful(review.id)}
                    className="text-gray-400 hover:text-white"
                  >
                    <ThumbsUp className="h-3 w-3 mr-1" />
                    Útil ({review.helpful})
                  </Button>
                  {userType === "model" && !review.response && (
                    <Button variant="ghost" size="sm" className="text-primary-400">
                      <MessageCircle className="h-3 w-3 mr-1" />
                      Responder
                    </Button>
                  )}
                </div>
                <div className="text-gray-400 text-xs">
                  {review.helpful > 0 && `${review.helpful} pessoas acharam útil`}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <Card className="bg-dark-800 border-gray-700">
          <CardContent className="p-12 text-center">
            <Star className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-white font-semibold mb-2">Nenhuma avaliação encontrada</h3>
            <p className="text-gray-400">
              {filterBy === "all"
                ? "Esta modelo ainda não recebeu avaliações."
                : `Nenhuma avaliação encontrada para ${filterBy}.`}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
