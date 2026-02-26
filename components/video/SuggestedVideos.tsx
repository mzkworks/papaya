import VideoCard from './VideoCard'
import type { Video } from '@/types'

interface SuggestedVideosProps {
  videos: Video[]
}

export default function SuggestedVideos({ videos }: SuggestedVideosProps) {
  if (videos.length === 0) return null

  return (
    <section className="mt-14">
      <h2 className="text-white/80 font-semibold text-lg tracking-tight mb-6">More Videos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  )
}
