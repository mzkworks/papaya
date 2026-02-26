import type { Platform } from '@/types'
import YouTubeEmbed from './YouTubeEmbed'
import TikTokEmbed from './TikTokEmbed'
import TwitterEmbed from './TwitterEmbed'

interface VideoPlayerProps {
  platform: Platform
  embed_url: string
  url: string
  title: string
}

export default function VideoPlayer({ platform, embed_url, url, title }: VideoPlayerProps) {
  switch (platform) {
    case 'youtube':
      return <YouTubeEmbed embed_url={embed_url} title={title} />
    case 'tiktok':
      return <TikTokEmbed embed_url={embed_url} title={title} />
    case 'x':
      return <TwitterEmbed url={url} title={title} />
    default:
      return (
        <div className="aspect-video w-full rounded-xl bg-dark-surface border border-dark-border flex items-center justify-center">
          <p className="text-white/30 text-sm">Unsupported platform</p>
        </div>
      )
  }
}
