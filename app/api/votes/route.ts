import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase'
import { hashIP, getRequestIP, verifyTurnstile } from '@/lib/utils'

export async function POST(request: Request) {
  const body = await request.json()
  const { video_id, turnstile_token } = body

  if (!video_id) {
    return NextResponse.json({ error: 'Missing video_id' }, { status: 400 })
  }

  // Validate Turnstile
  if (!turnstile_token) {
    return NextResponse.json({ error: 'Bot verification required' }, { status: 400 })
  }
  const valid = await verifyTurnstile(turnstile_token)
  if (!valid) {
    return NextResponse.json({ error: 'Bot verification failed' }, { status: 403 })
  }

  const supabase = createAdminClient()

  // Hash IP for deduplication
  const ip = getRequestIP(request)
  const ipHash = hashIP(ip)

  // Check for existing vote in last 24h
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  const { data: existingVote } = await supabase
    .from('votes')
    .select('id')
    .eq('video_id', video_id)
    .eq('ip_address', ipHash)
    .gte('created_at', oneDayAgo)
    .single()

  if (existingVote) {
    // Return current vote count
    const { data: video } = await supabase
      .from('videos')
      .select('vote_count')
      .eq('id', video_id)
      .single()

    return NextResponse.json(
      { error: 'Already voted', vote_count: video?.vote_count ?? 0 },
      { status: 409 }
    )
  }

  // Insert vote — trigger will increment vote_count atomically
  const { error } = await supabase.from('votes').insert({
    video_id,
    ip_address: ipHash,
  })

  if (error) {
    console.error('Vote error:', error)
    return NextResponse.json({ error: 'Failed to record vote' }, { status: 500 })
  }

  // Get updated vote count
  const { data: video } = await supabase
    .from('videos')
    .select('vote_count')
    .eq('id', video_id)
    .single()

  revalidatePath('/')
  return NextResponse.json({ success: true, vote_count: video?.vote_count ?? 0 })
}
