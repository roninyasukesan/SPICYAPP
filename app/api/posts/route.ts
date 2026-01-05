import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const profileId = searchParams.get("profile_id")

  const supabase = await createClient()

  let query = supabase
    .from("posts")
    .select(`
      *,
      profile:profiles(*)
    `)
    .order("created_at", { ascending: false })
    .limit(20)

  if (profileId) {
    query = query.eq("profile_id", profileId)
  }

  const { data, error } = await query

  if (error) {
    console.error("[v0] Error fetching posts:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()

  const { data, error } = await supabase
    .from("posts")
    .insert([
      {
        profile_id: user.id,
        ...body,
      },
    ])
    .select()
    .single()

  if (error) {
    console.error("[v0] Error creating post:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
