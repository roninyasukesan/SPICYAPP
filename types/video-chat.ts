export interface VideoRoom {
  id: string
  name: string
  hostId: string
  hostName: string
  isPrivate: boolean
  price?: number
  viewers: number
  isLive: boolean
  thumbnail: string
  duration: string
  tags: string[]
}

export interface ChatMessage {
  id: string
  userId: string
  username: string
  message: string
  timestamp: string
  type: "message" | "tip" | "system"
  amount?: number
}

export interface VideoCallState {
  isConnected: boolean
  isCameraOn: boolean
  isMicOn: boolean
  isScreenSharing: boolean
  participants: string[]
  duration: number
}
