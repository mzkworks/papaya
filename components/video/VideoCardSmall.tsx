import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { formatVoteCount } from '@/lib/utils'
import type { Video } from '@/types'

interface VideoCardSmallProps {
  video: Video
}

export default function VideoCardSmall({ video }: VideoCardSmallProps) {
  return (
    <Link
      href={`/video/${video.id}`}
      className="group flex flex-col bg-dark-surface/50 border border-white/[0.04] rounded-lg overflow-hidden cursor-pointer hover:border-papaya-green/25 hover:shadow-card-hover transition-all duration-300 flex-1 min-h-0"
    >
      {/* Thumbnail — fills remaining space, crops to fit */}
      <div className="relative flex-1 min-h-0 bg-dark-elevated overflow-hidden">
        <Image
          src={video.thumbnail_url}
          alt={video.title}
          fill
          sizes="(max-width: 1024px) 100vw, 30vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          unoptimized={video.platform === 'tiktok'}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-base/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Ripe Pick label */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-dark-base/70 backdrop-blur-md border border-white/[0.06] text-papaya-green text-[9px] font-semibold uppercase tracking-widest px-2 py-1 rounded-md">
          <div className="w-1 h-1 rounded-full bg-papaya-green" />
          Ripe Pick
        </div>
      </div>

      {/* Content — fixed height */}
      <div className="p-3 shrink-0">
        <h3 className="text-white/90 font-medium text-xs leading-snug line-clamp-2 mb-2 tracking-tight group-hover:text-white transition-colors duration-300">
          {video.title}
        </h3>
        <div className="flex items-center gap-1.5 flex-wrap">
          {video.tools && (
            <Badge variant="tool">{video.tools.name}</Badge>
          )}
          {video.categories && (
            <Badge variant="category">{video.categories.name}</Badge>
          )}
          <div className="ml-auto flex items-center gap-0.5 text-papaya-green shrink-0">
            <Heart size={11} fill="currentColor" />
            <span className="font-semibold text-xs tabular-nums">{formatVoteCount(video.vote_count)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
