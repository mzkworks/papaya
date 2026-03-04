'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    twttr?: {
      widgets: {
        createTweet: (
          tweetId: string,
          container: HTMLElement,
          options?: Record<string, unknown>
        ) => Promise<HTMLElement>
        load: () => void
      }
      ready: (callback: () => void) => void
    }
  }
}

interface TwitterEmbedProps {
  url: string
  title: string
}

function extractTweetId(url: string): string | null {
  const match = url.match(/(?:twitter\.com|x\.com)\/\w+\/status\/(\d+)/)
  return match ? match[1] : null
}

export default function TwitterEmbed({ url, title }: TwitterEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const tweetId = extractTweetId(url)

  useEffect(() => {
    if (!containerRef.current || !tweetId) return

    const container = containerRef.current
    let cancelled = false

    const renderTweet = () => {
      if (cancelled || !window.twttr || !container) return
      container.innerHTML = ''
      window.twttr.widgets.createTweet(tweetId, container, {
        theme: 'dark',
        align: 'center',
        dnt: true,
      })
    }

    const existingScript = document.querySelector('script[src="https://platform.twitter.com/widgets.js"]')
    if (existingScript) {
      if (window.twttr) {
        window.twttr.ready(renderTweet)
      }
    } else {
      const script = document.createElement('script')
      script.src = 'https://platform.twitter.com/widgets.js'
      script.async = true
      script.charset = 'utf-8'
      script.onload = () => {
        window.twttr?.ready(renderTweet)
      }
      document.body.appendChild(script)
    }

    return () => {
      cancelled = true
      if (container) container.innerHTML = ''
    }
  }, [tweetId])

  if (!tweetId) {
    return (
      <div className="aspect-video w-full rounded-xl bg-dark-surface border border-dark-border flex items-center justify-center">
        <p className="text-white/30 text-sm">Could not load tweet</p>
      </div>
    )
  }

  return (
    <div className="w-full flex justify-center py-4 rounded-xl" style={{ backgroundColor: '#17202A' }}>
      <div ref={containerRef} className="w-full max-w-xl" aria-label={title} />
    </div>
  )
}
