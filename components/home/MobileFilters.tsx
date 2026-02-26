'use client'

import type { Category } from '@/types'

interface MobileFiltersProps {
  categories: Category[]
  activeCategoryId: string | null
  onCategoryChange: (id: string | null) => void
}

export default function MobileFilters({
  categories,
  activeCategoryId,
  onCategoryChange,
}: MobileFiltersProps) {
  return (
    <div className="flex overflow-x-auto gap-2 pb-3 -mx-4 px-4 lg:hidden scrollbar-hide">
      <button
        onClick={() => onCategoryChange(null)}
        className={`shrink-0 text-xs font-medium px-4 py-1.5 rounded-lg border transition-all duration-300 ${
          !activeCategoryId
            ? 'bg-papaya-green border-papaya-green text-white'
            : 'bg-dark-surface/60 border-white/[0.06] text-white/40 hover:text-white/70 active:scale-[0.98]'
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`shrink-0 text-xs font-medium px-4 py-1.5 rounded-lg border transition-all duration-300 ${
            activeCategoryId === cat.id
              ? 'bg-papaya-green border-papaya-green text-white'
              : 'bg-dark-surface/60 border-white/[0.06] text-white/40 hover:text-white/70 active:scale-[0.98]'
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
