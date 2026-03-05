export const revalidate = 300

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { createServerClient } from '@/lib/supabase'
import VideoPlayer from '@/components/video/VideoPlayer'
import VotingSection from '@/components/video/VotingSection'
import Badge from '@/components/ui/Badge'
import SuggestedVideos from '@/components/video/SuggestedVideos'

interface VideoPageProps {
  params: { id: string }
}

export async function generateMetadata({ params }: VideoPageProps): Promise<Metadata> {
  const supabase = createServerClient()
  const { data: video } = await supabase
    .from('videos')
    .select('title, description, thumbnail_url')
    .eq('id', params.id)
    .eq('status', 'approved')
    .single()

  if (!video) return {}

  const description = video.description ?? 'Watch this AI-generated film on Prompt Society.'
  const imageUrl = video.thumbnail_url
    ? `https://www.promptsociety.tv/api/og-image?url=${encodeURIComponent(video.thumbnail_url)}`
    : undefined

  return {
    title: `${video.title} — Prompt Society`,
    description,
    openGraph: {
      title: video.title,
      description,
      type: 'video.other',
      images: imageUrl ? [{ url: imageUrl, width: 1280, height: 720 }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: video.title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  }
}

export default async function VideoPage({ params }: VideoPageProps) {
  const supabase = createServerClient()

  const { data: video } = await supabase
    .from('videos')
    .select('*, categories(id, name, slug), tools(id, name, slug)')
    .eq('id', params.id)
    .eq('status', 'approved')
    .single()

  if (!video) notFound()

  const { data: suggested } = await supabase
    .from('videos')
    .select('*, categories(id, name, slug), tools(id, name, slug)')
    .eq('status', 'approved')
    .neq('id', params.id)
    .order('vote_count', { ascending: false })
    .limit(6)

  const submittedDate = new Date(video.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Video Player */}
      <div className={`rounded-2xl overflow-hidden border border-white/[0.04] ${video.platform === 'tiktok' ? 'bg-white' : ''}`}>
        <VideoPlayer
          platform={video.platform}
          embed_url={video.embed_url}
          url={video.url}
          title={video.title}
        />
      </div>

      {/* Video Info */}
      <div className="mt-7">
        <h1 className="text-white font-semibold text-2xl md:text-3xl leading-snug tracking-tight mb-4 line-clamp-3">
          {video.title}
        </h1>

        <div className="flex items-center gap-2 flex-wrap mb-5">
          {video.categories && (
            <Badge variant="category">{video.categories.name}</Badge>
          )}
          {video.tools && (
            <Badge variant="tool">{video.tools.name}</Badge>
          )}
          <Badge variant="platform">{video.platform === 'x' ? 'X / Twitter' : video.platform}</Badge>
        </div>

        <VotingSection
          videoId={video.id}
          initialVoteCount={video.vote_count}
          sourceUrl={video.url}
          platform={video.platform}
        />

        <p className="text-white/20 text-xs mt-5 tracking-tight">Submitted {submittedDate}</p>
      </div>

      <hr className="border-white/[0.04] my-10" />

      <SuggestedVideos videos={suggested ?? []} />
    </div>
  )
}
