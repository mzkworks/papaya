import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { requireAdminSession } from '@/lib/auth'

export async function POST(request: Request) {
  const authError = await requireAdminSession()
  if (authError) return authError

  const { type, name, slug } = await request.json()
  if (!type || !name || !slug) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }
  if (!['category', 'tool'].includes(type)) {
    return NextResponse.json({ error: 'type must be category or tool' }, { status: 400 })
  }

  const supabase = createAdminClient()
  const table = type === 'category' ? 'categories' : 'tools'

  const { data, error } = await supabase
    .from(table)
    .insert({ name, slug })
    .select('id')
    .single()

  if (error) return NextResponse.json({ error: 'Failed to create tag' }, { status: 500 })
  return NextResponse.json({ success: true, id: data.id })
}

export async function DELETE(request: Request) {
  const authError = await requireAdminSession()
  if (authError) return authError

  const { type, id } = await request.json()
  if (!type || !id) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }
  if (!['category', 'tool'].includes(type)) {
    return NextResponse.json({ error: 'type must be category or tool' }, { status: 400 })
  }

  const supabase = createAdminClient()
  const table = type === 'category' ? 'categories' : 'tools'

  const { error } = await supabase.from(table).delete().eq('id', id)
  if (error) return NextResponse.json({ error: 'Failed to delete tag' }, { status: 500 })
  return NextResponse.json({ success: true })
}
