'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'

interface ThumbnailImageProps {
  src: string
  alt: string
  platform: string
  sizes: string
  priority?: boolean
}

export default function ThumbnailImage({ src, alt, platform, sizes, priority }: ThumbnailImageProps) {
  const [error, setError] = useState(!src)

  if (error) {
    return (
      <div className="absolute inset-0 bg-dark-elevated flex items-center justify-center">
        <Play size={32} className="text-white/15" fill="currentColor" />
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      unoptimized={platform === 'tiktok'}
      priority={priority}
      onError={() => setError(true)}
    />
  )
}
