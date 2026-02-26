import type { Platform } from '@/types'

interface PlatformSelectorProps {
  selected: Platform | null
  onSelect: (platform: Platform) => void
}

const platforms: { id: Platform; label: string; icon: string; color: string }[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    color: '#FF0000',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    icon: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
    color: '#ffffff',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
    color: '#ffffff',
  },
]

export default function PlatformSelector({ selected, onSelect }: PlatformSelectorProps) {
  return (
    <div>
      <h2 className="text-white/90 font-semibold text-xl tracking-tight mb-2">Submit Your AI Video</h2>
      <p className="text-white/30 text-sm tracking-tight mb-8">Choose the platform where your video is hosted.</p>

      <div className="grid grid-cols-3 gap-4">
        {platforms.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`flex flex-col items-center gap-4 rounded-2xl p-7 border transition-all duration-300 active:scale-[0.98] ${
              selected === p.id
                ? 'border-papaya-green/50 bg-papaya-green/[0.06] shadow-glow'
                : 'border-white/[0.06] bg-dark-surface/50 hover:border-white/[0.12] hover:bg-dark-surface/80'
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill={p.color}>
              <path d={p.icon} />
            </svg>
            <span className="text-white/80 font-medium text-sm tracking-tight">{p.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
