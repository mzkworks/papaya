import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { verifyTurnstile } from '@/lib/utils'

export async function POST(request: Request) {
  const body = await request.json()

  const {
    platform,
    url,
    embed_url,
    title,
    thumbnail_url,
    description,
    category_id,
    tool_id,
    submitter_name,
    submitter_email,
    turnstile_token,
  } = body

  // Validate required fields
  if (!platform || !url || !title || !category_id || !tool_id) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  if (!['youtube', 'tiktok', 'x'].includes(platform)) {
    return NextResponse.json({ error: 'Invalid platform' }, { status: 400 })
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

  const { error } = await supabase.from('videos').insert({
    platform,
    url,
    embed_url: embed_url || url,
    title,
    thumbnail_url: thumbnail_url || '',
    description: description || null,
    category_id,
    tool_id,
    submitter_name: submitter_name || null,
    submitter_email: submitter_email || null,
    status: 'pending',
  })

  if (error) {
    console.error('Submission error:', error)
    return NextResponse.json({ error: 'Failed to submit video' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
