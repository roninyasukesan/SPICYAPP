import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("models")
    .select(`
      *,
      profile:profiles(*),
      photos:model_photos(*)
    `)
    .eq("id", id)
    .single()

  if (error) {
    console.error("[v0] Error fetching model:", error)
    return NextResponse.json({ error: error.message }, { status: 404 })
  }

  // Increment view count
  await supabase
    .from("models")
    .update({ view_count: (data.view_count || 0) + 1 })
    .eq("id", id)

  return NextResponse.json(data)
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()

  const { data, error } = await supabase
    .from("models")
    .update(body)
    .eq("id", id)
    .eq("profile_id", user.id)
    .select()
    .single()

  if (error) {
    console.error("[v0] Error updating model:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
