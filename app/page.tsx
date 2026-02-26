export const revalidate = 60

import { createServerClient } from '@/lib/supabase'
import HomeContent from '@/components/home/HomeContent'

export default async function HomePage() {
  const supabase = createServerClient()

  // Fetch Ripe Picks
  const { data: ripePicks } = await supabase
    .from('videos')
    .select('*, categories(id, name, slug), tools(id, name, slug)')
    .eq('status', 'approved')
    .eq('is_ripe_pick', true)
    .order('ripe_pick_position', { ascending: true })
    .limit(3)

  // Fetch all approved videos for the feed
  const { data: allVideos } = await supabase
    .from('videos')
    .select('*, categories(id, name, slug), tools(id, name, slug)')
    .eq('status', 'approved')
    .order('vote_count', { ascending: false })

  // Fetch top voted this week for sidebar
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  const { data: topVoted } = await supabase
    .from('videos')
    .select('id, title, vote_count, approved_at')
    .eq('status', 'approved')
    .gte('approved_at', oneWeekAgo)
    .order('vote_count', { ascending: false })
    .limit(5)

  // Fetch categories and tools for sidebar/filters
  const { data: categories } = await supabase
    .from('categories')
    .select('id, name, slug')
    .order('name')

  const { data: tools } = await supabase
    .from('tools')
    .select('id, name, slug')
    .order('name')

  return (
    <div className="min-h-[100dvh]">
      <HomeContent
        ripePicks={ripePicks ?? []}
        videos={allVideos ?? []}
        topVoted={topVoted ?? []}
        categories={categories ?? []}
        tools={tools ?? []}
      />
    </div>
  )
}
