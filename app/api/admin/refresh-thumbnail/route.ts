import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { requireAdminSession } from '@/lib/auth'
import { fetchOEmbed } from '@/lib/oembed'

export async function POST(request: Request) {
  const authError = await requireAdminSession()
  if (authError) return authError

  const { video_id } = await request.json()
  if (!video_id) return NextResponse.json({ error: 'Missing video_id' }, { status: 400 })

  const supabase = createAdminClient()

  const { data: video, error: fetchError } = await supabase
    .from('videos')
    .select('url, platform')
    .eq('id', video_id)
    .single()

  if (fetchError || !video) return NextResponse.json({ error: 'Video not found' }, { status: 404 })

  try {
    const oembed = await fetchOEmbed(video.url)

    const { error } = await supabase
      .from('videos')
      .update({ thumbnail_url: oembed.thumbnail_url })
      .eq('id', video_id)

    if (error) return NextResponse.json({ error: 'Failed to update thumbnail' }, { status: 500 })

    return NextResponse.json({ success: true, thumbnail_url: oembed.thumbnail_url })
  } catch (e) {
    return NextResponse.json({ error: 'Failed to fetch thumbnail from platform' }, { status: 502 })
  }
}
