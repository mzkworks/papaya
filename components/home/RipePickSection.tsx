import VideoCardLarge from '@/components/video/VideoCardLarge'
import VideoCardSmall from '@/components/video/VideoCardSmall'
import type { Video } from '@/types'

interface RipePickSectionProps {
  videos: Video[]
}

export default function RipePickSection({ videos }: RipePickSectionProps) {
  if (videos.length === 0) return null

  const [first, second, third] = videos

  return (
    <section className="relative pb-4">
      {/* Subtle gradient glow behind the section */}
      <div className="absolute inset-0 bg-gradient-to-b from-papaya-green/[0.03] via-transparent to-transparent pointer-events-none" />

      <div className="relative">
        {/* Enclosure: subtle green tint on mobile, transparent on desktop */}
        <div className="rounded-2xl border border-papaya-green/[0.08] bg-papaya-green/[0.02] p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-3 lg:gap-5">
            {first && <VideoCardLarge video={first} />}

            {(second || third) && (
              <div className="flex flex-col gap-3 lg:gap-5 h-full">
                {second && <VideoCardSmall video={second} />}
                {third && <VideoCardSmall video={third} />}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
