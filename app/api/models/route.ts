import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const city = searchParams.get("city")
  const featured = searchParams.get("featured")

  const supabase = await createClient()

  let query = supabase
    .from("models")
    .select(`
      *,
      profile:profiles(*),
      photos:model_photos(*)
    `)
    .eq("available", true)
    .order("created_at", { ascending: false })

  if (category) {
    query = query.or(`category.eq.${category},category.eq.both`)
  }

  if (city) {
    query = query.eq("location_city", city)
  }

  if (featured === "true") {
    query = query.eq("is_featured", true)
  }

  const { data, error } = await query

  if (error) {
    console.error("[v0] Error fetching models:", error)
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
    .from("models")
    .insert([
      {
        profile_id: user.id,
        ...body,
      },
    ])
    .select()
    .single()

  if (error) {
    console.error("[v0] Error creating model:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
