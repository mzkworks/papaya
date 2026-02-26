'use client'

import { useEffect, useRef } from 'react'

interface TikTokEmbedProps {
  embed_url: string
  title: string
}

export default function TikTokEmbed({ embed_url, title }: TikTokEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const scriptRef = useRef<HTMLScriptElement | null>(null)

  // Extract video ID from embed URL
  const videoId = embed_url.split('/').pop()?.split('?')[0] || ''

  useEffect(() => {
    if (!containerRef.current || !videoId) return

    // Load TikTok embed script
    const existingScript = document.querySelector('script[src="https://www.tiktok.com/embed.js"]')
    if (!existingScript) {
      const script = document.createElement('script')
      script.src = 'https://www.tiktok.com/embed.js'
      script.async = true
      document.body.appendChild(script)
      scriptRef.current = script
    } else {
      // Script already loaded — trigger re-render
      // @ts-expect-error TikTok global
      if (window.instgrm) window.instgrm.Embeds.process()
    }

    return () => {
      if (scriptRef.current && document.body.contains(scriptRef.current)) {
        document.body.removeChild(scriptRef.current)
        scriptRef.current = null
      }
    }
  }, [videoId])

  return (
    <div ref={containerRef} className="w-full flex justify-center">
      <blockquote
        className="tiktok-embed"
        cite={`https://www.tiktok.com/video/${videoId}`}
        data-video-id={videoId}
        data-theme="dark"
        style={{ maxWidth: '605px', minWidth: '325px' }}
      >
        <section>
          <a href={`https://www.tiktok.com/video/${videoId}`} title={title}>
            {title}
          </a>
        </section>
      </blockquote>
    </div>
  )
}
