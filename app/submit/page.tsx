'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import PlatformSelector from '@/components/submit/PlatformSelector'
import SubmitForm from '@/components/submit/SubmitForm'
import type { Platform, Category, Tool } from '@/types'
import { createBrowserClient } from '@/lib/supabase-browser'

type Step = 'platform' | 'form' | 'success'

export default function SubmitPage() {
  const [step, setStep] = useState<Step>('platform')
  const [platform, setPlatform] = useState<Platform | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [tools, setTools] = useState<Tool[]>([])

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

  const handlePlatformSelect = (p: Platform) => {
    setPlatform(p)
    setStep('form')
  }

  return (
    <div className="flex-1 flex items-center justify-center px-6 py-12">
      {step === 'success' ? (
        <div className="w-full max-w-lg text-left">
          <div className="w-3 h-3 rounded-full bg-papaya-green mb-6" />
          <h1 className="text-white/90 font-semibold text-2xl tracking-tight mb-3">Video Submitted</h1>
          <p className="text-white/40 text-sm mb-10 leading-relaxed max-w-[45ch]">
            We&apos;ll review your video and it&apos;ll appear on Prompt Society if approved.
          </p>
          <Link
            href="/"
            className="inline-block bg-papaya-green hover:bg-papaya-green-hover text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-glow active:scale-[0.98]"
          >
            Back to Home
          </Link>
        </div>
      ) : (
        <div className="w-full max-w-2xl">
          {/* Step indicator */}
          <div className="flex items-center gap-4 mb-10">
            <div className={`flex items-center gap-2.5 text-sm font-medium tracking-tight ${step === 'platform' ? 'text-white/90' : 'text-white/25'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${step === 'platform' ? 'bg-papaya-green text-black' : 'bg-white/[0.04] text-white/25'}`}>1</span>
              Platform
            </div>
            <div className="w-6 h-px bg-white/[0.06]" />
            <div className={`flex items-center gap-2.5 text-sm font-medium tracking-tight ${step === 'form' ? 'text-white/90' : 'text-white/25'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${step === 'form' ? 'bg-papaya-green text-black' : 'bg-white/[0.04] text-white/25'}`}>2</span>
              Details
            </div>
          </div>

          {step === 'platform' && (
            <PlatformSelector selected={platform} onSelect={handlePlatformSelect} />
          )}

          {step === 'form' && platform && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-white/90 font-semibold text-xl tracking-tight">Video Details</h2>
                <button
                  onClick={() => setStep('platform')}
                  className="text-white/25 hover:text-white/50 text-xs tracking-tight transition-colors duration-300"
                >
                  Change platform
                </button>
              </div>
              <SubmitForm
                platform={platform}
                categories={categories}
                tools={tools}
                onSuccess={() => setStep('success')}
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
