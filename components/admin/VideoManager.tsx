'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Trash2, Pencil, Check, X, RefreshCw } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import type { Video, Category, Tool, VideoStatus } from '@/types'
import { createBrowserClient } from '@/lib/supabase-browser'

export default function VideoManager() {
  const [videos, setVideos] = useState<Video[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<{ title: string; category_id: string; tool_id: string; status: VideoStatus; is_ripe_pick: boolean; ripe_pick_position: string }>({
    title: '',
    category_id: '',
    tool_id: '',
    status: 'approved',
    is_ripe_pick: false,
    ripe_pick_position: '',
  })
  const [filter, setFilter] = useState<'all' | VideoStatus>('all')

  useEffect(() => {
    const supabase = createBrowserClient()
    Promise.all([
      fetch('/api/admin/videos').then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      }),
      supabase.from('categories').select('id, name, slug').order('name'),
      supabase.from('tools').select('id, name, slug').order('name'),
    ]).then(([videosData, catsRes, toolsRes]) => {
      setVideos(Array.isArray(videosData) ? videosData : [])
      setCategories((catsRes.data as Category[]) ?? [])
      setTools((toolsRes.data as Tool[]) ?? [])
    })
    .catch((e) => console.error('VideoManager fetch failed:', e))
    .finally(() => setLoading(false))
  }, [])

  const startEdit = (video: Video) => {
    setEditingId(video.id)
    setEditForm({
      title: video.title,
      category_id: video.category_id ?? '',
      tool_id: video.tool_id ?? '',
      status: video.status,
      is_ripe_pick: video.is_ripe_pick ?? false,
      ripe_pick_position: video.ripe_pick_position?.toString() ?? '',
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  const saveEdit = async (videoId: string) => {
    setActionLoading(videoId)
    try {
      await fetch('/api/admin/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          video_id: videoId,
          title: editForm.title,
          category_id: editForm.category_id || null,
          tool_id: editForm.tool_id || null,
          status: editForm.status,
          is_ripe_pick: editForm.is_ripe_pick,
          ripe_pick_position: editForm.is_ripe_pick && editForm.ripe_pick_position ? parseInt(editForm.ripe_pick_position) : null,
        }),
      })
      setVideos((prev) =>
        prev.map((v) =>
          v.id === videoId
            ? {
                ...v,
                title: editForm.title,
                category_id: editForm.category_id || null,
                tool_id: editForm.tool_id || null,
                status: editForm.status,
                categories: categories.find((c) => c.id === editForm.category_id) ?? null,
                tools: tools.find((t) => t.id === editForm.tool_id) ?? null,
              }
            : v
        )
      )
      setEditingId(null)
    } catch (e) {
      console.error(e)
    } finally {
      setActionLoading(null)
    }
  }

  const deleteVideo = async (videoId: string) => {
    setActionLoading(videoId)
    try {
      await fetch('/api/admin/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ video_id: videoId }),
      })
      setVideos((prev) => prev.filter((v) => v.id !== videoId))
      setDeleteConfirmId(null)
    } catch (e) {
      console.error(e)
    } finally {
      setActionLoading(null)
    }
  }

  const refreshThumbnail = async (videoId: string) => {
    setActionLoading(videoId + '-thumb')
    try {
      const res = await fetch('/api/admin/refresh-thumbnail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ video_id: videoId }),
      })
      const data = await res.json()
      if (data.success) {
        setVideos((prev) =>
          prev.map((v) => (v.id === videoId ? { ...v, thumbnail_url: data.thumbnail_url } : v))
        )
      }
    } catch (e) {
      console.error(e)
    } finally {
      setActionLoading(null)
    }
  }

  const filtered = filter === 'all' ? videos : videos.filter((v) => v.status === filter)

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-dark-elevated animate-pulse rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div>
      {/* Filter bar */}
      <div className="flex items-center gap-2 mb-5">
        {(['all', 'approved', 'pending', 'rejected'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
              filter === f
                ? 'bg-papaya-green/10 text-papaya-green'
                : 'text-white/40 hover:text-white'
            }`}
          >
            {f === 'all' ? `All (${videos.length})` : `${f} (${videos.filter((v) => v.status === f).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-white/30 text-sm">No videos found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((video) => (
            <div
              key={video.id}
              className="bg-dark-surface border border-dark-border rounded-xl p-4"
            >
              {editingId === video.id ? (
                /* Edit mode */
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm((f) => ({ ...f, title: e.target.value }))}
                    className="w-full bg-dark-elevated border border-dark-border rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-papaya-green/50"
                  />
                  <div className="flex gap-2 flex-wrap">
                    <select
                      value={editForm.category_id}
                      onChange={(e) => setEditForm((f) => ({ ...f, category_id: e.target.value }))}
                      className="bg-dark-elevated border border-dark-border rounded-lg px-3 py-2 text-xs text-white/80 focus:outline-none focus:border-papaya-green/50"
                    >
                      <option value="">No category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                    <select
                      value={editForm.tool_id}
                      onChange={(e) => setEditForm((f) => ({ ...f, tool_id: e.target.value }))}
                      className="bg-dark-elevated border border-dark-border rounded-lg px-3 py-2 text-xs text-white/80 focus:outline-none focus:border-papaya-green/50"
                    >
                      <option value="">No tool</option>
                      {tools.map((t) => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                    <select
                      value={editForm.status}
                      onChange={(e) => setEditForm((f) => ({ ...f, status: e.target.value as VideoStatus }))}
                      className="bg-dark-elevated border border-dark-border rounded-lg px-3 py-2 text-xs text-white/80 focus:outline-none focus:border-papaya-green/50"
                    >
                      <option value="approved">approved</option>
                      <option value="pending">pending</option>
                      <option value="rejected">rejected</option>
                    </select>
                  </div>
                  {/* Ripe Pick */}
                  <div className="flex items-center gap-3 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editForm.is_ripe_pick}
                        onChange={(e) => setEditForm((f) => ({ ...f, is_ripe_pick: e.target.checked, ripe_pick_position: e.target.checked ? f.ripe_pick_position || '1' : '' }))}
                        className="accent-papaya-green"
                      />
                      <span className="text-xs text-white/70 font-medium">Ripe Pick</span>
                    </label>
                    {editForm.is_ripe_pick && (
                      <select
                        value={editForm.ripe_pick_position}
                        onChange={(e) => setEditForm((f) => ({ ...f, ripe_pick_position: e.target.value }))}
                        className="bg-dark-elevated border border-dark-border rounded-lg px-3 py-1.5 text-xs text-white/80 focus:outline-none focus:border-papaya-green/50"
                      >
                        <option value="1">Position 1 (main)</option>
                        <option value="2">Position 2</option>
                        <option value="3">Position 3</option>
                      </select>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => saveEdit(video.id)}
                      disabled={actionLoading === video.id}
                      className="flex items-center gap-1.5 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-semibold px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
                    >
                      <Check size={13} />
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="flex items-center gap-1.5 text-white/40 hover:text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                    >
                      <X size={13} />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                /* View mode */
                <div className="flex items-center gap-4">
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
                      {video.is_ripe_pick && (
                        <span className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded text-papaya-green bg-papaya-green/10">
                          Ripe #{video.ripe_pick_position}
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded ${
                          video.status === 'approved'
                            ? 'text-green-400 bg-green-500/10'
                            : video.status === 'pending'
                            ? 'text-yellow-400 bg-yellow-500/10'
                            : 'text-red-400 bg-red-500/10'
                        }`}
                      >
                        {video.status}
                      </span>
                    </div>
                    <p className="text-white/20 text-xs mt-0.5">
                      {new Date(video.created_at).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => startEdit(video)}
                      className="flex items-center gap-1.5 text-white/40 hover:text-white border border-white/10 hover:border-white/20 text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                    >
                      <Pencil size={13} />
                      Edit
                    </button>

                    <button
                      onClick={() => refreshThumbnail(video.id)}
                      disabled={actionLoading === video.id + '-thumb'}
                      title="Refresh thumbnail from platform"
                      className="flex items-center gap-1.5 text-white/40 hover:text-white border border-white/10 hover:border-white/20 text-xs font-semibold px-3 py-2 rounded-lg transition-colors disabled:opacity-40"
                    >
                      <RefreshCw size={13} className={actionLoading === video.id + '-thumb' ? 'animate-spin' : ''} />
                    </button>

                    {deleteConfirmId === video.id ? (
                      <>
                        <button
                          onClick={() => deleteVideo(video.id)}
                          disabled={actionLoading === video.id}
                          className="flex items-center gap-1.5 bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-semibold px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
                        >
                          <Trash2 size={13} />
                          Confirm
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="text-white/30 hover:text-white text-xs px-2 py-2 transition-colors"
                        >
                          <X size={13} />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirmId(video.id)}
                        className="flex items-center gap-1.5 text-red-400/60 hover:text-red-400 border border-white/10 hover:border-red-500/30 text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                      >
                        <Trash2 size={13} />
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
