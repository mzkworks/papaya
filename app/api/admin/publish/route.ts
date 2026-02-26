import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { requireAdminSession } from '@/lib/auth'

export async function POST(request: Request) {
  const authError = await requireAdminSession()
  if (authError) return authError

  const body = await request.json()
  const {
    platform, url, embed_url, title, thumbnail_url,
    description, category_id, tool_id, is_ripe_pick, ripe_pick_position,
  } = body

  if (!platform || !url || !title || !category_id || !tool_id) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('videos')
    .insert({
      platform,
      url,
      embed_url: embed_url || url,
      title,
      thumbnail_url: thumbnail_url || '',
      description: description || null,
      category_id,
      tool_id,
      status: 'approved',
      approved_at: new Date().toISOString(),
      is_ripe_pick: is_ripe_pick ?? false,
      ripe_pick_position: is_ripe_pick ? (ripe_pick_position ?? null) : null,
    })
    .select('id')
    .single()

  if (error) return NextResponse.json({ error: 'Failed to publish' }, { status: 500 })
  return NextResponse.json({ success: true, video_id: data.id })
}
