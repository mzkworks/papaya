'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import Turnstile from 'react-turnstile'
import { detectPlatform } from '@/lib/oembed'
import type { Category, Tool, Platform } from '@/types'

interface SubmitFormProps {
  platform: Platform
  categories: Category[]
  tools: Tool[]
  onSuccess: () => void
}

interface FormState {
  url: string
  title: string
  description: string
  thumbnail_url: string
  embed_url: string
  category_id: string
  tool_id: string
  submitter_name: string
  submitter_email: string
}

const inputClass =
  'w-full bg-white/[0.03] border border-white/[0.06] text-white placeholder-white/15 rounded-xl px-4 py-3 focus:outline-none focus:border-papaya-green/50 transition-all duration-300 text-sm tracking-tight'

const labelClass = 'block text-white/45 text-[11px] font-medium uppercase tracking-widest mb-2'

export default function SubmitForm({ platform, categories, tools, onSuccess }: SubmitFormProps) {
  const [form, setForm] = useState<FormState>({
    url: '',
    title: '',
    description: '',
    thumbnail_url: '',
    embed_url: '',
    category_id: '',
    tool_id: '',
    submitter_name: '',
    submitter_email: '',
  })
  const [isFetching, setIsFetching] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fetchError, setFetchError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')

  const set = (key: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const fetchMetadata = useCallback(async (url: string) => {
    if (!url.trim()) return
    const detected = detectPlatform(url)
    if (!detected || detected !== platform) return

    setIsFetching(true)
    setFetchError('')
    try {
      const res = await fetch(`/api/oembed?url=${encodeURIComponent(url)}`)
      const data = await res.json()
      if (data.error) {
        setFetchError('Could not fetch video info. Please fill in manually.')
      } else {
        setForm((prev) => ({
          ...prev,
          title: data.title || prev.title,
          thumbnail_url: data.thumbnail_url || prev.thumbnail_url,
          embed_url: data.embed_url || prev.embed_url,
        }))
      }
    } catch {
      setFetchError('Could not fetch video info. Please fill in manually.')
    } finally {
      setIsFetching(false)
    }
  }, [platform])

  const handleUrlBlur = () => fetchMetadata(form.url)
  const handleUrlPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text')
    fetchMetadata(pasted)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.url || !form.title || !form.category_id || !form.tool_id) {
      setSubmitError('Please fill in all required fields.')
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      const res = await fetch('/api/submissions', {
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
          submitter_name: form.submitter_name,
          submitter_email: form.submitter_email,
          turnstile_token: turnstileToken,
        }),
      })

      const data = await res.json()
      if (data.success) {
        onSuccess()
      } else {
        setSubmitError(data.error || 'Submission failed. Please try again.')
      }
    } catch {
      setSubmitError('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* URL */}
      <div>
        <label className={labelClass}>
          Video URL <span className="text-papaya-green/70">*</span>
        </label>
        <input
          type="url"
          className={inputClass}
          placeholder={
            platform === 'youtube'
              ? 'https://youtube.com/watch?v=...'
              : platform === 'tiktok'
              ? 'https://www.tiktok.com/@user/video/...'
              : 'https://x.com/user/status/...'
          }
          value={form.url}
          onChange={(e) => set('url', e.target.value)}
          onBlur={handleUrlBlur}
          onPaste={handleUrlPaste}
          required
        />
        {isFetching && (
          <p className="text-white/25 text-xs mt-2 tracking-tight">Fetching video info...</p>
        )}
        {fetchError && (
          <p className="text-papaya-green/60 text-xs mt-2 tracking-tight">{fetchError}</p>
        )}
      </div>

      {/* Thumbnail preview */}
      {form.thumbnail_url && (
        <div className="rounded-lg overflow-hidden border border-white/[0.04] w-full max-w-sm">
          <div className="relative aspect-video">
            <Image
              src={form.thumbnail_url}
              alt="Thumbnail preview"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      )}

      {/* Title */}
      <div>
        <label className={labelClass}>
          Title <span className="text-papaya-green/70">*</span>
        </label>
        <input
          type="text"
          className={inputClass}
          placeholder="Video title"
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          required
          maxLength={200}
        />
      </div>

      {/* Description (optional) */}
      <div>
        <label className={labelClass}>Description <span className="text-white/15">(optional)</span></label>
        <textarea
          className={`${inputClass} resize-none`}
          placeholder="Brief description of the video..."
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          rows={3}
        />
      </div>

      {/* Category + Tool */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>
            Category <span className="text-papaya-green/70">*</span>
          </label>
          <select
            className={`${inputClass} cursor-pointer`}
            value={form.category_id}
            onChange={(e) => set('category_id', e.target.value)}
            required
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>
            AI Tool <span className="text-papaya-green/70">*</span>
          </label>
          <select
            className={`${inputClass} cursor-pointer`}
            value={form.tool_id}
            onChange={(e) => set('tool_id', e.target.value)}
            required
          >
            <option value="">Select tool</option>
            {tools.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Submitter info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Your Name <span className="text-white/15">(optional)</span></label>
          <input
            type="text"
            className={inputClass}
            placeholder="Your name"
            value={form.submitter_name}
            onChange={(e) => set('submitter_name', e.target.value)}
          />
        </div>
        <div>
          <label className={labelClass}>Email <span className="text-white/15">(notify when approved)</span></label>
          <input
            type="email"
            className={inputClass}
            placeholder="you@example.com"
            value={form.submitter_email}
            onChange={(e) => set('submitter_email', e.target.value)}
          />
        </div>
      </div>

      {submitError && (
        <p className="text-red-400/80 text-sm tracking-tight">{submitError}</p>
      )}

      <Turnstile
        sitekey={process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY!}
        theme="dark"
        appearance="always"
        onSuccess={(token) => setTurnstileToken(token)}
        onExpire={() => setTurnstileToken('')}
        onError={() => setTurnstileToken('')}
        className="rounded-lg overflow-hidden"
      />

      <button
        type="submit"
        disabled={isSubmitting || !turnstileToken}
        className="w-full bg-papaya-green hover:bg-papaya-green-hover disabled:opacity-40 disabled:cursor-not-allowed text-black font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-glow active:scale-[0.98]"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Video'}
      </button>
    </form>
  )
}
