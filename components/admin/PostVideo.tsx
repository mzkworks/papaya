'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { detectPlatform } from '@/lib/oembed'
import type { Category, Tool, Platform } from '@/types'
import { createBrowserClient } from '@/lib/supabase-browser'

const inputClass =
  'w-full bg-dark-elevated border border-dark-border text-white placeholder-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-papaya-green transition-colors text-sm'
const labelClass = 'block text-white/60 text-xs font-semibold uppercase tracking-wider mb-1.5'

export default function PostVideo() {
  const [categories, setCategories] = useState<Category[]>([])
  const [tools, setTools] = useState<Tool[]>([])
  const [platform, setPlatform] = useState<Platform | ''>('')
  const [form, setForm] = useState({
    url: '', embed_url: '', title: '', thumbnail_url: '',
    description: '', category_id: '', tool_id: '',
    is_ripe_pick: false, ripe_pick_position: '' as '' | '1' | '2' | '3',
  })
  const [isFetching, setIsFetching] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const supabase = createBrowserClient()
    Promise.all([
      supabase.from('categories').select('id, name, slug').order('name'),
      supabase.from('tools').select('id, name, slug').order('name'),
    ]).then(([{ data: cats }, { data: ts }]) => {
      if (cats) setCategories(cats)
      if (ts) setTools(ts)
    })
  }, [])

  const set = (key: keyof typeof form, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const fetchMeta = async (url: string) => {
    if (!url.trim()) return
    setIsFetching(true)
    try {
      const res = await fetch(`/api/oembed?url=${encodeURIComponent(url)}`)
      const data = await res.json()
      if (!data.error) {
        setForm((prev) => ({
          ...prev,
          title: data.title || prev.title,
          thumbnail_url: data.thumbnail_url || prev.thumbnail_url,
          embed_url: data.embed_url || prev.embed_url,
        }))
        const detected = detectPlatform(url)
        if (detected) setPlatform(detected)
      }
    } finally {
      setIsFetching(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!platform || !form.url || !form.title || !form.category_id || !form.tool_id) {
      setError('Please fill in all required fields.')
      return
    }
    setIsSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/admin/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform,
          url: form.url,
          embed_url: form.embed_url || form.url,
          title: form.title,
          thumbnail_url: form.thumbnail_url,
          description: form.description,
          category_id: form.category_id,
          tool_id: form.tool_id,
          is_ripe_pick: form.is_ripe_pick,
          ripe_pick_position: form.is_ripe_pick && form.ripe_pick_position
            ? Number(form.ripe_pick_position) : null,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess(true)
        setForm({ url: '', embed_url: '', title: '', thumbnail_url: '', description: '',
          category_id: '', tool_id: '', is_ripe_pick: false, ripe_pick_position: '' })
        setPlatform('')
        setTimeout(() => setSuccess(false), 3000)
      } else {
        setError(data.error || 'Failed to publish.')
      }
    } catch {
      setError('Something went wrong.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      {success && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm px-4 py-3 rounded-lg">
          Video published successfully!
        </div>
      )}

      {/* URL */}
      <div>
        <label className={labelClass}>Video URL *</label>
        <input type="url" className={inputClass} placeholder="YouTube, TikTok, or X URL"
          value={form.url}
          onChange={(e) => set('url', e.target.value)}
          onBlur={(e) => fetchMeta(e.target.value)}
          onPaste={(e) => fetchMeta(e.clipboardData.getData('text'))}
          required />
        {isFetching && <p className="text-white/30 text-xs mt-1">Fetching...</p>}
      </div>

      {/* Thumbnail preview */}
      {form.thumbnail_url && (
        <div className="rounded-xl overflow-hidden border border-dark-border w-48">
          <div className="relative aspect-video">
            <Image src={form.thumbnail_url} alt="thumb" fill className="object-cover" unoptimized />
          </div>
        </div>
      )}

      {/* Title */}
      <div>
        <label className={labelClass}>Title *</label>
        <input type="text" className={inputClass} placeholder="Video title"
          value={form.title} onChange={(e) => set('title', e.target.value)} required />
      </div>

      {/* Category + Tool */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Category *</label>
          <select className={`${inputClass} cursor-pointer`}
            value={form.category_id} onChange={(e) => set('category_id', e.target.value)} required>
            <option value="">Select</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>AI Tool *</label>
          <select className={`${inputClass} cursor-pointer`}
            value={form.tool_id} onChange={(e) => set('tool_id', e.target.value)} required>
            <option value="">Select</option>
            {tools.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
      </div>

      {/* Ripe Pick */}
      <div className="flex items-center gap-4 p-4 bg-dark-elevated rounded-xl">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.is_ripe_pick}
            onChange={(e) => set('is_ripe_pick', e.target.checked)}
            className="w-4 h-4 accent-papaya-green" />
          <span className="text-white text-sm font-semibold">Set as Ripe Pick 🍉</span>
        </label>
        {form.is_ripe_pick && (
          <select
            className="bg-dark-surface border border-dark-border text-white text-sm rounded-lg px-3 py-2"
            value={form.ripe_pick_position}
            onChange={(e) => set('ripe_pick_position', e.target.value as '' | '1' | '2' | '3')}
          >
            <option value="">Position</option>
            <option value="1">1 (Large)</option>
            <option value="2">2 (Small)</option>
            <option value="3">3 (Small)</option>
          </select>
        )}
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <button type="submit" disabled={isSubmitting}
        className="bg-papaya-green hover:bg-papaya-green-hover disabled:opacity-50 text-black font-bold px-8 py-3 rounded-lg transition-colors">
        {isSubmitting ? 'Publishing...' : 'Publish Now'}
      </button>
    </form>
  )
}
