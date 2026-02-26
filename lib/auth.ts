import { NextResponse } from 'next/server'
import { createServerClient } from './supabase'

/**
 * Verify admin session. Returns null if authenticated, or a 401 response if not.
 */
export async function requireAdminSession(): Promise<NextResponse | null> {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return null
}
