import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { formatVoteCount } from '@/lib/utils'
import type { Video } from '@/types'

interface VideoCardLargeProps {
  video: Video
}

export default function VideoCardLarge({ video }: VideoCardLargeProps) {
  return (
    <Link
      href={`/video/${video.id}`}
      className="group block bg-dark-surface/50 border border-papaya-green/10 rounded-lg overflow-hidden cursor-pointer hover:border-papaya-green/30 hover:shadow-card-hover transition-all duration-300"
    >
      <div className="relative aspect-video w-full bg-dark-elevated overflow-hidden">
        <Image
          src={video.thumbnail_url}
          alt={video.title}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          unoptimized={video.platform === 'tiktok'}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-base/50 via-transparent to-transparent" />

        {/* Ripe Pick label */}
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-dark-base/70 backdrop-blur-md border border-white/[0.06] text-papaya-green text-[10px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-papaya-green" />
          Ripe Pick
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-white font-semibold text-lg leading-snug line-clamp-2 mb-3 tracking-tight group-hover:text-white/90 transition-colors duration-300">
          {video.title}
        </h3>
        <div className="flex items-center gap-2 flex-wrap">
          {video.tools && (
            <Badge variant="tool">{video.tools.name}</Badge>
          )}
          {video.categories && (
            <Badge variant="category">{video.categories.name}</Badge>
          )}
          <div className="ml-auto flex items-center gap-1 text-papaya-green shrink-0">
            <Heart size={13} fill="currentColor" />
            <span className="font-semibold text-sm tabular-nums">{formatVoteCount(video.vote_count)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
