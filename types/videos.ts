export interface Video {
  id: string
  title: string
  description: string
  thumbnail: string
  videoUrl: string
  duration: string
  views: number
  likes: number
  dislikes: number
  uploadDate: string
  uploaderId: string
  uploaderName: string
  uploaderAvatar: string
  uploaderVerified: boolean
  isPremium: boolean
  price?: number
  category: string
  tags: string[]
  isLiked?: boolean
  isDisliked?: boolean
  isFavorited?: boolean
  ageRating: "18+" | "21+"
  quality: "HD" | "4K" | "VR"
}

export interface VideoCategory {
  id: string
  name: string
  icon: string
  videoCount: number
  isPremium?: boolean
}

export interface VideoComment {
  id: string
  videoId: string
  userId: string
  username: string
  userAvatar: string
  content: string
  likes: number
  dislikes: number
  timestamp: string
  replies?: VideoComment[]
  isLiked?: boolean
  isDisliked?: boolean
}

export interface Playlist {
  id: string
  name: string
  description: string
  thumbnail: string
  videoCount: number
  isPrivate: boolean
  createdBy: string
  createdAt: string
  videos: Video[]
}

export interface VideoUpload {
  title: string
  description: string
  category: string
  tags: string[]
  isPremium: boolean
  price?: number
  thumbnail: File | null
  video: File | null
  ageRating: "18+" | "21+"
}
