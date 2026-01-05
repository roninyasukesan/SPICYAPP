export interface User {
  id: string
  name: string
  username: string
  avatar: string
  isVerified: boolean
  isVip: boolean
  userType: "client" | "model"
  bio?: string
  followers: number
  following: number
  posts: number
}

export interface Post {
  id: string
  userId: string
  user: User
  content: string
  images: string[]
  video?: string
  likes: number
  comments: number
  shares: number
  isLiked: boolean
  createdAt: string
  hashtags: string[]
  location?: string
}

export interface Comment {
  id: string
  postId: string
  userId: string
  user: User
  content: string
  likes: number
  isLiked: boolean
  createdAt: string
  replies?: Comment[]
}

export interface Story {
  id: string
  userId: string
  user: User
  content: string
  image?: string
  video?: string
  createdAt: string
  expiresAt: string
  views: number
  isViewed: boolean
}

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  type: "text" | "image" | "video"
  createdAt: string
  isRead: boolean
}

export interface Conversation {
  id: string
  participants: User[]
  lastMessage: Message
  unreadCount: number
  updatedAt: string
}
