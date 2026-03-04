'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import SidebarSection from './SidebarSection'
import type { Category, Tool } from '@/types'

interface TopVotedVideo {
  id: string
  title: string
  vote_count: number
}

interface SidebarProps {
  topVoted: TopVotedVideo[]
  categories: Category[]
  tools: Tool[]
  activeCategoryId?: string | null
  activeToolId?: string | null
  onCategoryChange?: (id: string | null) => void
  onToolChange?: (id: string | null) => void
}

export default function Sidebar({
  topVoted,
  categories,
  tools,
  activeCategoryId,
  activeToolId,
  onCategoryChange,
  onToolChange,
}: SidebarProps) {
  return (
    <aside className="w-72 shrink-0 space-y-4 sticky top-24 self-start">
      {/* Top Voted This Week */}
      <SidebarSection title="Trending This Week">
        {topVoted.length === 0 ? (
          <p className="text-white/20 text-xs tracking-tight">No videos yet</p>
        ) : (
          <ol className="space-y-3">
            {topVoted.map((video, i) => (
              <li key={video.id}>
                <Link
                  href={`/video/${video.id}`}
                  className="flex items-start gap-3 group"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-white/60 text-xs leading-snug line-clamp-2 tracking-tight group-hover:text-white/90 transition-colors duration-300">
                      {video.title}
                    </p>
                    <span className="flex items-center gap-0.5 mt-1.5 text-papaya-green text-[11px]">
                      <Heart size={10} fill="currentColor" />
                      <span className="tabular-nums">{video.vote_count}</span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </SidebarSection>

      {/* Categories */}
      <SidebarSection title="Categories">
        <div className="space-y-0.5">
          <button
            onClick={() => onCategoryChange?.(null)}
            className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-all duration-300 ${
              !activeCategoryId
                ? 'text-papaya-green font-semibold bg-papaya-green/[0.06]'
                : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange?.(cat.id)}
              className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-all duration-300 ${
                activeCategoryId === cat.id
                  ? 'text-papaya-green font-semibold bg-papaya-green/[0.06]'
                  : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </SidebarSection>

      {/* Tools */}
      <SidebarSection title="AI Tools">
        <div className="space-y-0.5">
          <button
            onClick={() => onToolChange?.(null)}
            className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-all duration-300 ${
              !activeToolId
                ? 'text-papaya-green font-semibold bg-papaya-green/[0.06]'
                : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'
            }`}
          >
            All Tools
          </button>
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onToolChange?.(tool.id)}
              className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-all duration-300 ${
                activeToolId === tool.id
                  ? 'text-papaya-green font-semibold bg-papaya-green/[0.06]'
                  : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'
              }`}
            >
              {tool.name}
            </button>
          ))}
        </div>
      </SidebarSection>

      {/* Submit CTA */}
      <div className="bg-dark-surface/60 border border-white/[0.04] rounded-lg p-5">
        <p className="text-white/40 text-xs mb-4 leading-relaxed tracking-tight">
          Made a great AI film? Submit it for review.
        </p>
        <Link
          href="/submit"
          className="block w-full text-center bg-papaya-green hover:bg-papaya-green-hover text-black text-sm font-semibold px-4 py-2.5 rounded-lg transition-all duration-300 hover:shadow-glow active:scale-[0.98]"
        >
          Submit Your Video
        </Link>
      </div>

      {/* About */}
      <SidebarSection title="About">
        <p className="text-white/30 text-xs leading-relaxed mb-3 tracking-tight">
          The best AI-generated films on the internet. Curated, not algorithmic.
        </p>
        <Link href="/about" className="text-papaya-green text-xs hover:opacity-70 transition-opacity duration-300">
          Read our manifesto
        </Link>
      </SidebarSection>

      {/* Partner */}
      <div className="bg-dark-surface/40 border border-dashed border-white/[0.06] rounded-lg p-5">
        <p className="text-white/15 text-[11px] uppercase tracking-widest font-semibold mb-2">Partner Space</p>
        <p className="text-white/25 text-xs leading-relaxed tracking-tight">
          Reach AI filmmakers and creators.
        </p>
        <Link href="/about#partner" className="text-white/30 text-xs hover:text-white/50 transition-colors duration-300 mt-2 inline-block">
          Partner with Prompt Society
        </Link>
      </div>
    </aside>
  )
}
