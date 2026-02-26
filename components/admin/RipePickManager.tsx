'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import type { Video } from '@/types'
import { createBrowserClient } from '@/lib/supabase-browser'

export default function RipePickManager() {
  const [ripePicks, setRipePicks] = useState<(Video | null)[]>([null, null, null])
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Video[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    const supabase = createBrowserClient()
    supabase
      .from('videos')
      .select('*, categories(id, name, slug), tools(id, name, slug)')
      .eq('status', 'approved')
      .eq('is_ripe_pick', true)
      .order('ripe_pick_position', { ascending: true })
      .then(({ data }) => {
        if (data) {
          const picks: (Video | null)[] = [null, null, null]
          data.forEach((v: Video) => {
            if (v.ripe_pick_position && v.ripe_pick_position >= 1 && v.ripe_pick_position <= 3) {
              picks[v.ripe_pick_position - 1] = v
            }
          })
          setRipePicks(picks)
        }
      })
  }, [])

  const handleSearch = async (q: string) => {
    setSearchQuery(q)
    if (!q.trim()) { setSearchResults([]); return }
    const supabase = createBrowserClient()
    const { data } = await supabase
      .from('videos')
      .select('id, title, thumbnail_url')
      .eq('status', 'approved')
      .ilike('title', `%${q}%`)
      .limit(6)
    setSearchResults((data as Video[]) ?? [])
  }

  const assignPick = (video: Video, position: 1 | 2 | 3) => {
    setRipePicks((prev) => {
      const next = [...prev]
      next[position - 1] = video
      return next
    })
    setSearchQuery('')
    setSearchResults([])
  }

  const removePick = (position: 1 | 2 | 3) => {
    setRipePicks((prev) => {
      const next = [...prev]
      next[position - 1] = null
      return next
    })
  }

  const save = async () => {
    setIsSaving(true)
    const picks = ripePicks
      .map((v, i) => v ? { video_id: v.id, position: (i + 1) as 1 | 2 | 3 } : null)
      .filter(Boolean)

    await fetch('/api/admin/ripe-pick', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ picks }),
    })
    setIsSaving(false)
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const positionLabels = ['Position 1 (Large)', 'Position 2 (Small)', 'Position 3 (Small)']

  return (
    <div className="max-w-2xl space-y-5">
      {saveSuccess && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm px-4 py-3 rounded-lg">
          Ripe Picks saved!
        </div>
      )}

      {/* Current picks */}
      <div className="space-y-3">
        {ripePicks.map((video, i) => (
          <div key={i} className="flex items-center gap-3 bg-dark-surface border border-dark-border rounded-xl p-3">
            <span className="text-white/30 text-xs font-bold w-6 shrink-0">{i + 1}</span>
            {video ? (
              <>
                <div className="relative w-16 aspect-video rounded-lg overflow-hidden bg-dark-elevated shrink-0">
                  {video.thumbnail_url && (
                    <Image src={video.thumbnail_url} alt={video.title} fill className="object-cover" unoptimized />
                  )}
                </div>
                <p className="flex-1 text-white text-sm font-medium line-clamp-1">{video.title}</p>
                <button onClick={() => removePick((i + 1) as 1 | 2 | 3)}
                  className="text-white/30 hover:text-red-400 transition-colors">
                  <X size={14} />
                </button>
              </>
            ) : (
              <p className="text-white/25 text-sm">{positionLabels[i]} — empty</p>
            )}
          </div>
        ))}
      </div>

      {/* Search to add */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search approved videos to assign..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full bg-dark-elevated border border-dark-border text-white placeholder-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-papaya-green transition-colors text-sm"
        />
        {searchResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 bg-dark-elevated border border-dark-border rounded-xl mt-1 z-10 overflow-hidden">
            {searchResults.map((v) => (
              <div key={v.id} className="p-3 hover:bg-dark-surface border-b border-dark-border last:border-none">
                <p className="text-white text-sm font-medium mb-2">{v.title}</p>
                <div className="flex gap-2">
                  {([1, 2, 3] as const).map((pos) => (
                    <button key={pos} onClick={() => assignPick(v, pos)}
                      className="text-xs text-papaya-green border border-papaya-green/30 px-2 py-1 rounded-lg hover:bg-papaya-green/10 transition-colors">
                      Set pos {pos}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <button onClick={save} disabled={isSaving}
        className="bg-papaya-green hover:bg-papaya-green-hover disabled:opacity-50 text-black font-bold px-6 py-2.5 rounded-lg transition-colors text-sm">
        {isSaving ? 'Saving...' : 'Save Ripe Picks'}
      </button>
    </div>
  )
}
