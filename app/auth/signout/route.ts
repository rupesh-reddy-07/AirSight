import { NextResponse, type NextRequest } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    await supabase.auth.signOut()
  } catch {
    // ignore, still redirect
  }
  const url = new URL("/", request.url)
  return NextResponse.redirect(url)
}
