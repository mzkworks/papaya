import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { formatVoteCount } from '@/lib/utils'
import type { Video } from '@/types'

interface VideoCardProps {
  video: Video
}

export default function VideoCard({ video }: VideoCardProps) {
  return (
    <Link
      href={`/video/${video.id}`}
      className="group block bg-dark-surface/50 border border-white/[0.04] rounded-lg overflow-hidden cursor-pointer hover:border-papaya-green/30 hover:shadow-card-hover transition-all duration-300"
    >
      <div className="relative aspect-video w-full bg-dark-elevated overflow-hidden">
        <Image
          src={video.thumbnail_url}
          alt={video.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          unoptimized={video.platform === 'tiktok'}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-base/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-4">
        <h3 className="text-white/90 font-medium text-sm leading-snug line-clamp-2 h-[2.625rem] mb-3 tracking-tight group-hover:text-white transition-colors duration-300">
          {video.title}
        </h3>
        <div className="flex items-center gap-1.5 flex-wrap">
          {video.tools && (
            <Badge variant="tool">{video.tools.name}</Badge>
          )}
          {video.categories && (
            <Badge variant="category">{video.categories.name}</Badge>
          )}
          <div className="ml-auto flex items-center gap-1 text-papaya-green shrink-0">
            <Heart size={11} fill="currentColor" />
            <span className="font-semibold text-xs tabular-nums">{formatVoteCount(video.vote_count)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
