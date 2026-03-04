'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Check, X, ExternalLink } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import type { Video } from '@/types'

export default function SubmissionQueue() {
  const [submissions, setSubmissions] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/queue')
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((data) => {
        setSubmissions(Array.isArray(data) ? data : [])
      })
      .catch((e) => console.error('Queue fetch failed:', e))
      .finally(() => setLoading(false))
  }, [])

  const handleAction = async (videoId: string, action: 'approve' | 'reject') => {
    setActionLoading(videoId)
    try {
      await fetch(`/api/admin/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ video_id: videoId }),
      })
      setSubmissions((prev) => prev.filter((v) => v.id !== videoId))
    } catch (e) {
      console.error(e)
    } finally {
      setActionLoading(null)
    }
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-dark-elevated animate-pulse rounded-xl" />
        ))}
      </div>
    )
  }

  if (submissions.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-white/30 text-sm">Queue is empty — no pending submissions.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {submissions.map((video) => (
        <div
          key={video.id}
          className="flex items-center gap-4 bg-dark-surface border border-dark-border rounded-xl p-4"
        >
          {/* Thumbnail */}
          <div className="relative w-24 aspect-video shrink-0 rounded-lg overflow-hidden bg-dark-elevated">
            {video.thumbnail_url && (
              <Image
                src={video.thumbnail_url}
                alt={video.title}
                fill
                className="object-cover"
                unoptimized
              />
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm line-clamp-1">{video.title}</p>
            <div className="flex items-center gap-1.5 mt-1 flex-wrap">
              <Badge variant="platform">{video.platform}</Badge>
              {video.categories && <Badge variant="category">{video.categories.name}</Badge>}
              {video.tools && <Badge variant="tool">{video.tools.name}</Badge>}
            </div>
            {video.submitter_name && (
              <p className="text-white/30 text-xs mt-1">
                By {video.submitter_name}
                {video.submitter_email ? ` · ${video.submitter_email}` : ''}
              </p>
            )}
            <div className="flex items-center gap-3 mt-0.5">
              <p className="text-white/20 text-xs">
                {new Date(video.created_at).toLocaleDateString()}
              </p>
              {video.url && (
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-white/40 hover:text-white/80 text-xs transition-colors"
                >
                  <ExternalLink size={11} />
                  Open link
                </a>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleAction(video.id, 'approve')}
              disabled={actionLoading === video.id}
              className="flex items-center gap-1.5 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-semibold px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              <Check size={13} />
              Approve
            </button>
            <button
              onClick={() => handleAction(video.id, 'reject')}
              disabled={actionLoading === video.id}
              className="flex items-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-semibold px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              <X size={13} />
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
