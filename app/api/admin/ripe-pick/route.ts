import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { requireAdminSession } from '@/lib/auth'

export async function POST(request: Request) {
  const authError = await requireAdminSession()
  if (authError) return authError

  const { picks } = await request.json()
  // picks: Array<{ video_id: string, position: 1 | 2 | 3 }>

  if (!Array.isArray(picks)) {
    return NextResponse.json({ error: 'picks must be an array' }, { status: 400 })
  }

  const supabase = createAdminClient()

  // Clear all existing ripe picks
  const { error: clearError } = await supabase
    .from('videos')
    .update({ is_ripe_pick: false, ripe_pick_position: null })
    .eq('is_ripe_pick', true)

  if (clearError) return NextResponse.json({ error: 'Failed to clear ripe picks' }, { status: 500 })

  // Set new ripe picks
  for (const pick of picks) {
    const { error } = await supabase
      .from('videos')
      .update({ is_ripe_pick: true, ripe_pick_position: pick.position })
      .eq('id', pick.video_id)

    if (error) {
      console.error('Ripe pick set error:', error)
    }
  }

  return NextResponse.json({ success: true })
}
