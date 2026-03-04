'use client'

import { useState, useMemo } from 'react'
import RipePickSection from './RipePickSection'
import VideoCard from '@/components/video/VideoCard'
import MobileFilters from './MobileFilters'
import Sidebar from '@/components/layout/Sidebar'
import type { Video, Category, Tool } from '@/types'

interface TopVotedVideo {
  id: string
  title: string
  vote_count: number
}

interface HomeContentProps {
  ripePicks: Video[]
  videos: Video[]
  topVoted: TopVotedVideo[]
  categories: Category[]
  tools: Tool[]
}

export default function HomeContent({ ripePicks, videos, topVoted, categories, tools }: HomeContentProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null)
  const [activeToolId, setActiveToolId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return videos.filter((v) => {
      if (activeCategoryId && v.category_id !== activeCategoryId) return false
      if (activeToolId && v.tool_id !== activeToolId) return false
      return true
    })
  }, [videos, activeCategoryId, activeToolId])

  const activeCategory = categories.find((c) => c.id === activeCategoryId)
  const activeTool = tools.find((t) => t.id === activeToolId)

  return (
    <div className="max-w-[1800px] mx-auto px-6 py-10 flex gap-10 items-start">
      {/* Left column: Ripe Pick + All Videos */}
      <div className="flex-1 min-w-0">
        <RipePickSection videos={ripePicks} />

        <div className="mt-8 lg:mt-5">
          {/* Mobile divider */}
          <div className="border-t border-white/[0.06] mb-6 lg:hidden" />

          {/* Section header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white/90 font-semibold text-base tracking-tight">
              {activeCategory || activeTool ? (
                <span>
                  Filtered{' '}
                  <span className="text-papaya-green">
                    {[activeCategory?.name, activeTool?.name].filter(Boolean).join(' / ')}
                  </span>
                </span>
              ) : (
                'All Videos'
              )}
            </h2>
            {(activeCategoryId || activeToolId) && (
              <button
                onClick={() => { setActiveCategoryId(null); setActiveToolId(null) }}
                className="text-white/25 hover:text-white/60 text-xs tracking-tight transition-colors duration-300"
              >
                Clear
              </button>
            )}
          </div>

          {/* Mobile filters */}
          <MobileFilters
            categories={categories}
            activeCategoryId={activeCategoryId}
            onCategoryChange={setActiveCategoryId}
          />

          {/* Video grid */}
          {filtered.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-white/25 text-sm mb-4 tracking-tight">Nothing here yet.</p>
              <a href="/submit" className="text-papaya-green text-sm hover:opacity-70 transition-opacity duration-300">
                Be the first to submit
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-2">
              {filtered.map((video, i) => (
                <div
                  key={video.id}
                  className="stagger-item"
                  style={{ '--index': i } as React.CSSProperties}
                >
                  <VideoCard video={video} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right column: Sidebar — desktop only */}
      <div className="hidden lg:block">
        <Sidebar
          topVoted={topVoted}
          categories={categories}
          tools={tools}
          activeCategoryId={activeCategoryId}
          activeToolId={activeToolId}
          onCategoryChange={setActiveCategoryId}
          onToolChange={setActiveToolId}
        />
      </div>
    </div>
  )
}
