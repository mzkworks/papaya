import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { requireAdminSession } from '@/lib/auth'

export async function POST(request: Request) {
  const authError = await requireAdminSession()
  if (authError) return authError

  const { video_id } = await request.json()
  if (!video_id) return NextResponse.json({ error: 'Missing video_id' }, { status: 400 })

  const supabase = createAdminClient()
  const { error } = await supabase
    .from('videos')
    .update({ status: 'approved', approved_at: new Date().toISOString() })
    .eq('id', video_id)

  if (error) return NextResponse.json({ error: 'Failed to approve' }, { status: 500 })
  return NextResponse.json({ success: true })
}
