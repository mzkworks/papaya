'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createBrowserClient } from '@/lib/supabase-browser'
import SubmissionQueue from './SubmissionQueue'
import PostVideo from './PostVideo'
import RipePickManager from './RipePickManager'
import TagManager from './TagManager'
import VideoManager from './VideoManager'
import { LogOut } from 'lucide-react'

type Tab = 'queue' | 'post' | 'ripe-picks' | 'tags' | 'videos'

const tabs: { id: Tab; label: string }[] = [
  { id: 'queue', label: 'Queue' },
  { id: 'post', label: 'Post Video' },
  { id: 'ripe-picks', label: 'Ripe Picks' },
  { id: 'tags', label: 'Tags' },
  { id: 'videos', label: 'All Videos' },
]

export default function AdminTabs() {
  const [activeTab, setActiveTab] = useState<Tab>('queue')
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createBrowserClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  return (
    <div>
      {/* Tab bar */}
      <div className="flex items-center justify-between mb-6 border-b border-dark-border pb-4">
        <div className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-papaya-green/10 text-papaya-green'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-white/30 hover:text-white text-xs transition-colors"
        >
          <LogOut size={13} />
          Sign out
        </button>
      </div>

      {/* Tab content */}
      <div>
        {activeTab === 'queue' && <SubmissionQueue />}
        {activeTab === 'post' && <PostVideo />}
        {activeTab === 'ripe-picks' && <RipePickManager />}
        {activeTab === 'tags' && <TagManager />}
        {activeTab === 'videos' && <VideoManager />}
      </div>
    </div>
  )
}
