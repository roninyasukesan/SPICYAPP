import { supabase } from "./supabase"
import type { User } from "@/types/auth"

// User API functions
export const userApi = {
  async getProfile(userId: string) {
    const { data, error } = await supabase.from("users").select("*").eq("id", userId).single()

    if (error) throw error
    return data
  },

  async updateProfile(userId: string, updates: Partial<User>) {
    const { data, error } = await supabase
      .from("users")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId)
      .select()
      .single()

    if (error) throw error
    return data
  },
}

// Model API functions
export const modelApi = {
  async getProfiles(filters?: {
    state?: string
    city?: string
    services?: string[]
    priceRange?: string
    isOnline?: boolean
    limit?: number
    offset?: number
  }) {
    let query = supabase
      .from("model_profiles")
      .select(`
        *,
        users!inner(name, is_verified, is_premium),
        model_photos(photo_url, is_primary, order_index)
      `)
      .order("created_at", { ascending: false })

    if (filters?.state) {
      query = query.eq("location_state", filters.state)
    }
    if (filters?.city) {
      query = query.eq("location_city", filters.city)
    }
    if (filters?.isOnline !== undefined) {
      query = query.eq("is_online", filters.isOnline)
    }
    if (filters?.services?.length) {
      query = query.overlaps("services", filters.services)
    }
    if (filters?.limit) {
      query = query.limit(filters.limit)
    }
    if (filters?.offset) {
      query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1)
    }

    const { data, error } = await query
    if (error) throw error
    return data
  },

  async getProfile(profileId: string) {
    const { data, error } = await supabase
      .from("model_profiles")
      .select(`
        *,
        users!inner(name, email, phone, is_verified, is_premium),
        model_photos(photo_url, is_primary, is_verified, order_index)
      `)
      .eq("id", profileId)
      .single()

    if (error) throw error
    return data
  },

  async createProfile(userId: string, profileData: any) {
    const { data, error } = await supabase
      .from("model_profiles")
      .insert({
        user_id: userId,
        ...profileData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updateProfile(profileId: string, updates: any) {
    const { data, error } = await supabase
      .from("model_profiles")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", profileId)
      .select()
      .single()

    if (error) throw error
    return data
  },
}

// Booking API functions
export const bookingApi = {
  async create(bookingData: any) {
    const { data, error } = await supabase
      .from("bookings")
      .insert({
        ...bookingData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) throw error
    return data
  },

  async getByUser(userId: string, userType: "client" | "model") {
    let query = supabase
      .from("bookings")
      .select(`
        *,
        model_profiles!inner(artistic_name, user_id),
        users!bookings_client_id_fkey(name, email)
      `)
      .order("created_at", { ascending: false })

    if (userType === "client") {
      query = query.eq("client_id", userId)
    } else {
      query = query.eq("model_profiles.user_id", userId)
    }

    const { data, error } = await query
    if (error) {
      if (error.code === "PGRST205" || (typeof error.message === "string" && error.message.includes("Could not find the table"))) {
        return []
      }
      throw error
    }
    return data
  },

  async updateStatus(bookingId: string, status: string) {
    const { data, error } = await supabase
      .from("bookings")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", bookingId)
      .select()
      .single()

    if (error) throw error
    return data
  },
}

// SpicyCoins API functions
export const coinsApi = {
  async getWallet(userId: string) {
    const { data, error } = await supabase.from("spicy_coins_wallets").select("*").eq("user_id", userId).single()

    if (error) {
      if (error.code === "PGRST116") {
        return await this.createWallet(userId)
      }
      if (error.code === "PGRST205" || (typeof error.message === "string" && error.message.includes("Could not find the table"))) {
        const now = new Date().toISOString()
        return {
          user_id: userId,
          balance: 1000,
          total_earned: 1000,
          created_at: now,
          updated_at: now,
        }
      }
      throw error
    }
    return data
  },

  async createWallet(userId: string) {
    try {
      const { data, error } = await supabase
        .from("spicy_coins_wallets")
        .insert({
          user_id: userId,
          balance: 1000,
          total_earned: 1000,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .select()
        .single()

      if (error) throw error

      await this.createTransaction(userId, {
        type: "bonus",
        amount: 1000,
        description: "Bônus de boas-vindas",
        status: "completed",
      })

      return data
    } catch (error: any) {
      if (error.code === "PGRST205" || (typeof error.message === "string" && error.message.includes("Could not find the table"))) {
        const now = new Date().toISOString()
        return {
          user_id: userId,
          balance: 1000,
          total_earned: 1000,
          created_at: now,
          updated_at: now,
        }
      }
      throw error
    }
  },

  async createTransaction(userId: string, transactionData: any) {
    const { data, error } = await supabase
      .from("spicy_coins_transactions")
      .insert({
        user_id: userId,
        ...transactionData,
        created_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) {
      if (error.code === "PGRST205" || (typeof error.message === "string" && error.message.includes("Could not find the table"))) {
        return {
          id: "mock_tx",
          user_id: userId,
          ...transactionData,
          created_at: new Date().toISOString(),
        }
      }
      throw error
    }
    return data
  },

  async getTransactions(userId: string, limit = 50) {
    const { data, error } = await supabase
      .from("spicy_coins_transactions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(limit)

    if (error) {
      if (error.code === "PGRST205" || (typeof error.message === "string" && error.message.includes("Could not find the table"))) {
        return []
      }
      throw error
    }
    return data
  },

  async updateBalance(userId: string, amount: number, type: "add" | "subtract") {
    const { data: wallet, error: walletError } = await supabase
      .from("spicy_coins_wallets")
      .select("balance")
      .eq("user_id", userId)
      .single()

    if (walletError) {
      if (walletError.code === "PGRST205" || (typeof walletError.message === "string" && walletError.message.includes("Could not find the table"))) {
        const base = 1000
        const newBalanceMock = type === "add" ? base + amount : base - amount
        if (newBalanceMock < 0) {
          throw new Error("Saldo insuficiente")
        }
        return {
          user_id: userId,
          balance: newBalanceMock,
          updated_at: new Date().toISOString(),
        }
      }
      throw walletError
    }

    const newBalance = type === "add" ? wallet.balance + amount : wallet.balance - amount

    if (newBalance < 0) {
      throw new Error("Saldo insuficiente")
    }

    const { data, error } = await supabase
      .from("spicy_coins_wallets")
      .update({
        balance: newBalance,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", userId)
      .select()
      .single()

    if (error) throw error
    return data
  },
}

// Messages API functions
export const messagesApi = {
  async getConversations(userId: string) {
    const { data, error } = await supabase
      .from("conversations")
      .select(`
        *,
        participant_1_user:users!conversations_participant_1_fkey(id, name, avatar_url),
        participant_2_user:users!conversations_participant_2_fkey(id, name, avatar_url),
        last_message:messages!conversations_last_message_id_fkey(content, created_at)
      `)
      .or(`participant_1.eq.${userId},participant_2.eq.${userId}`)
      .order("updated_at", { ascending: false })

    if (error) throw error
    return data
  },

  async getMessages(conversationId: string, limit = 50) {
    const { data, error } = await supabase
      .from("messages")
      .select(`
        *,
        sender:users!messages_sender_id_fkey(name, avatar_url)
      `)
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true })
      .limit(limit)

    if (error) throw error
    return data
  },

  async sendMessage(messageData: any) {
    const { data, error } = await supabase
      .from("messages")
      .insert({
        ...messageData,
        created_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) throw error

    // Update conversation
    await supabase
      .from("conversations")
      .update({
        last_message_id: data.id,
        updated_at: new Date().toISOString(),
      })
      .eq("id", messageData.conversation_id)

    return data
  },

  async createConversation(participant1: string, participant2: string) {
    const { data, error } = await supabase
      .from("conversations")
      .insert({
        participant_1: participant1,
        participant_2: participant2,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) throw error
    return data
  },
}
