interface SidebarSectionProps {
  title: string
  children: React.ReactNode
}

export default function SidebarSection({ title, children }: SidebarSectionProps) {
  return (
    <div className="bg-dark-surface/60 border border-white/[0.04] rounded-lg p-5">
      <h3 className="text-white/50 font-semibold text-[11px] uppercase tracking-widest mb-4">
        {title}
      </h3>
      {children}
    </div>
  )
}
