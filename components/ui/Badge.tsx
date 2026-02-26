interface BadgeProps {
  children: React.ReactNode
  variant: 'tool' | 'category' | 'platform'
}

const variantClasses = {
  tool: 'bg-white/[0.04] border-white/[0.06] text-white/35',
  category: 'bg-white/[0.04] border-white/[0.06] text-white/35',
  platform: 'bg-white/[0.04] border-white/[0.06] text-white/35',
}

export default function Badge({ children, variant }: BadgeProps) {
  return (
    <span
      className={`border text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full transition-colors duration-300 ${variantClasses[variant]}`}
    >
      {children}
    </span>
  )
}
