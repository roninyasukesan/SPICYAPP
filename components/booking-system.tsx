"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  CalendarIcon,
  Clock,
  MapPin,
  DollarSign,
  CreditCard,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  User,
  Star,
  Crown,
} from "lucide-react"
import type { BookingRequest, UnifiedModel } from "@/types/unified-profile"

interface BookingSystemProps {
  model: UnifiedModel
  userType: "client" | "model"
  platform: "luxuryEscort" | "contentCreator" | "spicyTube"
}

interface BookingFormData {
  service: string
  date: Date | undefined
  time: string
  duration: number
  location: string
  specialRequests: string
  contactMethod: "whatsapp" | "email" | "platform"
  clientInfo: {
    name: string
    phone: string
    email: string
    age: string
    occupation: string
  }
  budget: number
  paymentMethod: "pix" | "card" | "cash" | "transfer"
  agreedToTerms: boolean
  requiresScreening: boolean
}

// Mock data para demonstração
const mockBookings: BookingRequest[] = [
  {
    id: "booking1",
    modelId: "1",
    clientId: "client1",
    platform: "luxuryEscort",
    type: "escort",
    details: {
      service: "Jantar",
      date: "2024-01-20T20:00:00Z",
      duration: 4,
      location: "Restaurante Fasano",
      specialRequests: "Mesa reservada, ambiente discreto",
      budget: 800,
    },
    status: "pending",
    paymentStatus: "pending",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
    messages: [],
  },
  {
    id: "booking2",
    modelId: "1",
    clientId: "client2",
    platform: "contentCreator",
    type: "content",
    details: {
      service: "Conteúdo Personalizado",
      date: "2024-01-18T14:00:00Z",
      duration: 1,
      specialRequests: "Tema específico: lingerie vermelha, ambiente romântico",
      budget: 150,
    },
    status: "accepted",
    paymentStatus: "deposit_paid",
    createdAt: "2024-01-14T15:30:00Z",
    updatedAt: "2024-01-15T09:15:00Z",
    messages: [],
  },
]

export function BookingSystem({ model, userType, platform }: BookingSystemProps) {
  const [bookings, setBookings] = useState<BookingRequest[]>(mockBookings)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [bookingForm, setBookingForm] = useState<BookingFormData>({
    service: "",
    date: undefined,
    time: "",
    duration: 2,
    location: "",
    specialRequests: "",
    contactMethod: "whatsapp",
    clientInfo: {
      name: "",
      phone: "",
      email: "",
      age: "",
      occupation: "",
    },
    budget: 0,
    paymentMethod: "pix",
    agreedToTerms: false,
    requiresScreening: false,
  })

  const platformConfig = {
    luxuryEscort: {
      title: "Agendar Encontro",
      services: model.platforms.luxuryEscort.services,
      rates: model.platforms.luxuryEscort.rates,
      minDuration: model.platforms.luxuryEscort.availability.minimumBooking,
      advanceNotice: model.platforms.luxuryEscort.availability.advanceNotice,
      deposit: model.platforms.luxuryEscort.policies.deposit,
      screening: model.platforms.luxuryEscort.policies.screening,
    },
    contentCreator: {
      title: "Solicitar Conteúdo",
      services: ["Fotos Personalizadas", "Vídeos Personalizados", "Live Privada", "Mensagem de Vídeo"],
      rates: { custom: model.platforms.contentCreator.customContent.basePrice },
      minDuration: 1,
      advanceNotice: 24,
      deposit: 50,
      screening: false,
    },
    spicyTube: {
      title: "Agendar Live Privada",
      services: ["Live Privada", "Show Personalizado", "Chat Privado"],
      rates: { live: model.platforms.spicyTube.monetization.tipJar ? 100 : 50 },
      minDuration: 15,
      advanceNotice: 2,
      deposit: 30,
      screening: false,
    },
  }

  const config = platformConfig[platform]

  const calculateTotal = () => {
    let baseRate = 0

    if (platform === "luxuryEscort") {
      baseRate = platformConfig.luxuryEscort.rates.hourly || 0
    } else if (platform === "contentCreator") {
      baseRate = platformConfig.contentCreator.rates.custom || 0
    } else {
      baseRate = platformConfig.spicyTube.rates.live || 0
    }

    const total = baseRate * (platform === "luxuryEscort" ? bookingForm.duration : 1)
    const deposit = (total * platformConfig[platform].deposit) / 100

    return { total, deposit }
  }

  const submitBooking = () => {
    if (!bookingForm.service || !bookingForm.date || !bookingForm.clientInfo.name) {
      return
    }

    const { total } = calculateTotal()

    const newBooking: BookingRequest = {
      id: `booking_${Date.now()}`,
      modelId: model.id,
      clientId: "current_user",
      platform,
      type: platform === "luxuryEscort" ? "escort" : platform === "contentCreator" ? "content" : "live",
      details: {
        service: bookingForm.service,
        date: bookingForm.date.toISOString(),
        duration: bookingForm.duration,
        location: bookingForm.location,
        specialRequests: bookingForm.specialRequests,
        budget: total,
      },
      status: "pending",
      paymentStatus: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [],
    }

    setBookings((prev) => [newBooking, ...prev])
    setShowBookingForm(false)

    // Reset form
    setBookingForm({
      service: "",
      date: undefined,
      time: "",
      duration: 2,
      location: "",
      specialRequests: "",
      contactMethod: "whatsapp",
      clientInfo: {
        name: "",
        phone: "",
        email: "",
        age: "",
        occupation: "",
      },
      budget: 0,
      paymentMethod: "pix",
      agreedToTerms: false,
      requiresScreening: false,
    })
  }

  const updateBookingStatus = (bookingId: string, status: BookingRequest["status"]) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, status, updatedAt: new Date().toISOString() } : booking,
      ),
    )
  }

  const getStatusColor = (status: BookingRequest["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "accepted":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "declined":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "completed":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "cancelled":
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getStatusText = (status: BookingRequest["status"]) => {
    switch (status) {
      case "pending":
        return "Pendente"
      case "accepted":
        return "Aceito"
      case "declined":
        return "Recusado"
      case "completed":
        return "Concluído"
      case "cancelled":
        return "Cancelado"
      default:
        return status
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">{config.title}</h2>
          <p className="text-gray-400">
            {userType === "client"
              ? `Agende um serviço com ${model.personalInfo.artisticName}`
              : "Gerencie suas solicitações de agendamento"}
          </p>
        </div>
        {userType === "client" && (
          <Button onClick={() => setShowBookingForm(true)} className="bg-primary-600 hover:bg-primary-700">
            <CalendarIcon className="h-4 w-4 mr-2" />
            Nova Solicitação
          </Button>
        )}
      </div>

      {/* Booking Form */}
      {showBookingForm && userType === "client" && (
        <Card className="bg-dark-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <CalendarIcon className="h-5 w-5 mr-2" />
              {config.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Service Selection */}
            <div>
              <label className="text-white font-medium mb-2 block">Serviço Desejado</label>
              <Select
                value={bookingForm.service}
                onValueChange={(value) => setBookingForm((prev) => ({ ...prev, service: value }))}
              >
                <SelectTrigger className="bg-dark-700 border-gray-600 text-white">
                  <SelectValue placeholder="Selecione um serviço" />
                </SelectTrigger>
                <SelectContent className="bg-dark-700 border-gray-600">
                  {config.services.map((service) => (
                    <SelectItem key={service} value={service} className="text-white">
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-white font-medium mb-2 block">Data</label>
                <Calendar
                  mode="single"
                  selected={bookingForm.date}
                  onSelect={(date) => setBookingForm((prev) => ({ ...prev, date }))}
                  disabled={(date) => {
                    const today = new Date()
                    const minDate = new Date(today.getTime() + config.advanceNotice * 60 * 60 * 1000)
                    return date < minDate
                  }}
                  className="bg-dark-700 border border-gray-600 rounded-md"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-white font-medium mb-2 block">Horário</label>
                  <Input
                    type="time"
                    value={bookingForm.time}
                    onChange={(e) => setBookingForm((prev) => ({ ...prev, time: e.target.value }))}
                    className="bg-dark-700 border-gray-600 text-white"
                  />
                </div>
                {platform === "luxuryEscort" && (
                  <div>
                    <label className="text-white font-medium mb-2 block">Duração (horas)</label>
                    <Input
                      type="number"
                      min={config.minDuration}
                      value={bookingForm.duration}
                      onChange={(e) =>
                        setBookingForm((prev) => ({ ...prev, duration: Number.parseInt(e.target.value) || 2 }))
                      }
                      className="bg-dark-700 border-gray-600 text-white"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Location (for escort services) */}
            {platform === "luxuryEscort" && (
              <div>
                <label className="text-white font-medium mb-2 block">Local</label>
                <Input
                  value={bookingForm.location}
                  onChange={(e) => setBookingForm((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="Ex: Hotel, Restaurante, Endereço específico..."
                  className="bg-dark-700 border-gray-600 text-white"
                />
              </div>
            )}

            {/* Special Requests */}
            <div>
              <label className="text-white font-medium mb-2 block">Solicitações Especiais</label>
              <Textarea
                value={bookingForm.specialRequests}
                onChange={(e) => setBookingForm((prev) => ({ ...prev, specialRequests: e.target.value }))}
                placeholder="Descreva detalhes específicos, preferências ou solicitações especiais..."
                rows={3}
                className="bg-dark-700 border-gray-600 text-white resize-none"
              />
            </div>

            {/* Client Information */}
            <div>
              <h4 className="text-white font-semibold mb-3">Informações de Contato</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white font-medium mb-2 block">Nome Completo</label>
                  <Input
                    value={bookingForm.clientInfo.name}
                    onChange={(e) =>
                      setBookingForm((prev) => ({
                        ...prev,
                        clientInfo: { ...prev.clientInfo, name: e.target.value },
                      }))
                    }
                    className="bg-dark-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <label className="text-white font-medium mb-2 block">WhatsApp</label>
                  <Input
                    value={bookingForm.clientInfo.phone}
                    onChange={(e) =>
                      setBookingForm((prev) => ({
                        ...prev,
                        clientInfo: { ...prev.clientInfo, phone: e.target.value },
                      }))
                    }
                    placeholder="+55 11 99999-9999"
                    className="bg-dark-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <label className="text-white font-medium mb-2 block">E-mail</label>
                  <Input
                    type="email"
                    value={bookingForm.clientInfo.email}
                    onChange={(e) =>
                      setBookingForm((prev) => ({
                        ...prev,
                        clientInfo: { ...prev.clientInfo, email: e.target.value },
                      }))
                    }
                    className="bg-dark-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <label className="text-white font-medium mb-2 block">Idade</label>
                  <Input
                    value={bookingForm.clientInfo.age}
                    onChange={(e) =>
                      setBookingForm((prev) => ({
                        ...prev,
                        clientInfo: { ...prev.clientInfo, age: e.target.value },
                      }))
                    }
                    className="bg-dark-700 border-gray-600 text-white"
                  />
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div>
              <h4 className="text-white font-semibold mb-3">Informações de Pagamento</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white font-medium mb-2 block">Método de Pagamento</label>
                  <Select
                    value={bookingForm.paymentMethod}
                    onValueChange={(value: any) => setBookingForm((prev) => ({ ...prev, paymentMethod: value }))}
                  >
                    <SelectTrigger className="bg-dark-700 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-dark-700 border-gray-600">
                      <SelectItem value="pix" className="text-white">
                        PIX
                      </SelectItem>
                      <SelectItem value="card" className="text-white">
                        Cartão de Crédito
                      </SelectItem>
                      <SelectItem value="cash" className="text-white">
                        Dinheiro
                      </SelectItem>
                      <SelectItem value="transfer" className="text-white">
                        Transferência
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-white font-medium mb-2 block">Resumo de Valores</label>
                  <div className="bg-dark-700 p-3 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Valor total:</span>
                      <span className="text-white">R$ {calculateTotal().total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Depósito ({config.deposit}%):</span>
                      <span className="text-green-400">R$ {calculateTotal().deposit}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={bookingForm.agreedToTerms}
                  onChange={(e) => setBookingForm((prev) => ({ ...prev, agreedToTerms: e.target.checked }))}
                  className="mt-1 rounded border-gray-600 bg-dark-700"
                />
                <label htmlFor="terms" className="text-gray-300 text-sm">
                  Concordo com os termos e condições, políticas de cancelamento e entendo que um depósito de{" "}
                  {config.deposit}% é necessário para confirmar o agendamento.
                </label>
              </div>

              {config.screening && (
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="screening"
                    checked={bookingForm.requiresScreening}
                    onChange={(e) => setBookingForm((prev) => ({ ...prev, requiresScreening: e.target.checked }))}
                    className="mt-1 rounded border-gray-600 bg-dark-700"
                  />
                  <label htmlFor="screening" className="text-gray-300 text-sm">
                    Aceito passar pelo processo de verificação/screening conforme política da modelo.
                  </label>
                </div>
              )}
            </div>

            {/* Important Notes */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h5 className="text-blue-400 font-medium">Informações Importantes</h5>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• Antecedência mínima: {config.advanceNotice} horas</li>
                    <li>• Depósito necessário: {config.deposit}% do valor total</li>
                    {platform === "luxuryEscort" && <li>• Duração mínima: {config.minDuration} horas</li>}
                    {config.screening && <li>• Processo de verificação obrigatório</li>}
                    <li>• Cancelamento com menos de 24h: taxa de 50%</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={submitBooking}
                disabled={
                  !bookingForm.service ||
                  !bookingForm.date ||
                  !bookingForm.clientInfo.name ||
                  !bookingForm.agreedToTerms
                }
                className="bg-primary-600 hover:bg-primary-700"
              >
                <CalendarIcon className="h-4 w-4 mr-2" />
                Enviar Solicitação
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowBookingForm(false)}
                className="border-gray-600 bg-transparent"
              >
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Bookings List */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-white">
          {userType === "client" ? "Minhas Solicitações" : "Solicitações Recebidas"}
        </h3>

        {bookings.length === 0 ? (
          <Card className="bg-dark-800 border-gray-700">
            <CardContent className="p-12 text-center">
              <CalendarIcon className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h4 className="text-white font-semibold mb-2">Nenhuma solicitação encontrada</h4>
              <p className="text-gray-400">
                {userType === "client"
                  ? "Você ainda não fez nenhuma solicitação de agendamento."
                  : "Você ainda não recebeu solicitações de agendamento."}
              </p>
            </CardContent>
          </Card>
        ) : (
          bookings.map((booking) => (
            <Card key={booking.id} className="bg-dark-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        booking.platform === "luxuryEscort"
                          ? "bg-gold-500/20"
                          : booking.platform === "contentCreator"
                            ? "bg-pink-500/20"
                            : "bg-red-500/20"
                      }`}
                    >
                      {booking.platform === "luxuryEscort" ? (
                        <Crown className="h-5 w-5 text-gold-400" />
                      ) : booking.platform === "contentCreator" ? (
                        <Star className="h-5 w-5 text-pink-400" />
                      ) : (
                        <CalendarIcon className="h-5 w-5 text-red-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{booking.details.service}</h4>
                      <p className="text-gray-400 text-sm">
                        {new Date(booking.details.date).toLocaleDateString("pt-BR")} às{" "}
                        {new Date(booking.details.date).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(booking.status)}>{getStatusText(booking.status)}</Badge>
                    <Badge
                      className={`${
                        booking.paymentStatus === "paid"
                          ? "bg-green-500/20 text-green-400"
                          : booking.paymentStatus === "deposit_paid"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {booking.paymentStatus === "paid"
                        ? "Pago"
                        : booking.paymentStatus === "deposit_paid"
                          ? "Depósito Pago"
                          : booking.paymentStatus === "pending"
                            ? "Pagamento Pendente"
                            : "Reembolsado"}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-300 text-sm">{booking.details.duration}h</span>
                  </div>
                  {booking.details.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-300 text-sm">{booking.details.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-300 text-sm">R$ {booking.details.budget}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-300 text-sm">
                      {userType === "client" ? model.personalInfo.artisticName : "Cliente"}
                    </span>
                  </div>
                </div>

                {booking.details.specialRequests && (
                  <div className="mb-4">
                    <h5 className="text-white font-medium mb-2">Solicitações Especiais:</h5>
                    <p className="text-gray-300 text-sm bg-dark-700 p-3 rounded-lg">
                      {booking.details.specialRequests}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                  <div className="text-gray-400 text-sm">
                    Criado em {new Date(booking.createdAt).toLocaleDateString("pt-BR")}
                  </div>
                  <div className="flex gap-2">
                    {userType === "model" && booking.status === "pending" && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => updateBookingStatus(booking.id, "accepted")}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Aceitar
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateBookingStatus(booking.id, "declined")}
                          className="border-red-500 text-red-400 bg-transparent"
                        >
                          Recusar
                        </Button>
                      </>
                    )}
                    <Button size="sm" variant="outline" className="border-gray-600 bg-transparent">
                      <MessageCircle className="h-3 w-3 mr-1" />
                      Chat
                    </Button>
                    {booking.status === "accepted" && booking.paymentStatus === "pending" && userType === "client" && (
                      <Button size="sm" className="bg-primary-600 hover:bg-primary-700">
                        <CreditCard className="h-3 w-3 mr-1" />
                        Pagar
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
