'use client'

import { Heart } from 'lucide-react'
import { formatVoteCount } from '@/lib/utils'

interface VoteButtonProps {
  count: number
  voted?: boolean
  size?: 'sm' | 'lg'
  onClick?: () => void
  disabled?: boolean
}

export default function VoteButton({
  count,
  voted = false,
  size = 'sm',
  onClick,
  disabled = false,
}: VoteButtonProps) {
  if (size === 'sm') {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`flex items-center gap-1 transition-all duration-300 disabled:cursor-default ${
          voted ? 'text-papaya-green' : 'text-white/40 hover:text-white/80'
        }`}
      >
        <Heart size={13} fill="currentColor" />
        <span className="font-semibold text-xs tabular-nums">{formatVoteCount(count)}</span>
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-2 px-6 py-2.5 rounded-lg border transition-all duration-300 disabled:cursor-default active:scale-[0.98] ${
        voted
          ? 'bg-papaya-green/10 border-papaya-green/60 text-papaya-green shadow-glow'
          : 'bg-dark-surface/60 border-white/[0.06] hover:border-papaya-green/40 text-white'
      }`}
    >
      <Heart size={16} fill="currentColor" />
      <span className="font-semibold text-base tabular-nums">{formatVoteCount(count)}</span>
    </button>
  )
}
