import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { requireAdminSession } from '@/lib/auth'

export async function GET() {
  const authError = await requireAdminSession()
  if (authError) return authError

  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('videos')
    .select('*, categories(id, name, slug), tools(id, name, slug)')
    .eq('status', 'pending')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: 'Failed to fetch queue' }, { status: 500 })
  return NextResponse.json(data)
}
