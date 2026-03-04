'use client'

import { useState, useEffect, useRef } from 'react'
import { ExternalLink } from 'lucide-react'
import Turnstile, { BoundTurnstileObject } from 'react-turnstile'
import VoteButton from '@/components/ui/VoteButton'
import type { Platform } from '@/types'

interface VotingSectionProps {
  videoId: string
  initialVoteCount: number
  sourceUrl: string
  platform: Platform
}

const platformLabel: Record<Platform, string> = {
  youtube: 'YouTube',
  tiktok: 'TikTok',
  x: 'X (Twitter)',
}

export default function VotingSection({
  videoId,
  initialVoteCount,
  sourceUrl,
  platform,
}: VotingSectionProps) {
  const [voteCount, setVoteCount] = useState(initialVoteCount)
  const [hasVoted, setHasVoted] = useState(false)
  const [isVoting, setIsVoting] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const boundTurnstileRef = useRef<BoundTurnstileObject | null>(null)

  useEffect(() => {
    const voted = localStorage.getItem(`voted_${videoId}`)
    if (voted === 'true') setHasVoted(true)
  }, [videoId])

  const handleVote = async () => {
    if (hasVoted || isVoting) return
    setIsVoting(true)

    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          video_id: videoId,
          turnstile_token: turnstileToken,
        }),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setVoteCount(data.vote_count ?? voteCount + 1)
        setHasVoted(true)
        localStorage.setItem(`voted_${videoId}`, 'true')
        boundTurnstileRef.current?.reset()
        setTurnstileToken('')
      } else if (data.error === 'Already voted') {
        setHasVoted(true)
        localStorage.setItem(`voted_${videoId}`, 'true')
        if (data.vote_count) setVoteCount(data.vote_count)
      }
    } catch {
      // Fail silently
    } finally {
      setIsVoting(false)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-5 flex-wrap">
        <VoteButton
          count={voteCount}
          voted={hasVoted}
          size="lg"
          onClick={handleVote}
          disabled={hasVoted || isVoting || !turnstileToken}
        />

        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-white/30 hover:text-white/70 text-sm tracking-tight transition-colors duration-300"
        >
          Watch on {platformLabel[platform]}
          <ExternalLink size={13} strokeWidth={1.5} />
        </a>
      </div>

      {!hasVoted && (
        <Turnstile
          sitekey={process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY!}
          theme="dark"
          appearance="interaction-only"
          onSuccess={(token, _preClearance, bound) => {
            setTurnstileToken(token)
            boundTurnstileRef.current = bound
          }}
          onExpire={() => setTurnstileToken('')}
          onError={() => setTurnstileToken('')}
        />
      )}
    </div>
  )
}
