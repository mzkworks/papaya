'use client'

import { useState, useEffect } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import type { Category, Tool } from '@/types'
import { createBrowserClient } from '@/lib/supabase-browser'

export default function TagManager() {
  const [categories, setCategories] = useState<Category[]>([])
  const [tools, setTools] = useState<Tool[]>([])
  const [newCat, setNewCat] = useState('')
  const [newTool, setNewTool] = useState('')

  const load = async () => {
    const supabase = createBrowserClient()
    const [{ data: cats }, { data: ts }] = await Promise.all([
      supabase.from('categories').select('id, name, slug').order('name'),
      supabase.from('tools').select('id, name, slug').order('name'),
    ])
    if (cats) setCategories(cats)
    if (ts) setTools(ts)
  }

  useEffect(() => { load() }, [])

  const toSlug = (name: string) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

  const addTag = async (type: 'category' | 'tool', name: string) => {
    if (!name.trim()) return
    await fetch('/api/admin/tags', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, name: name.trim(), slug: toSlug(name) }),
    })
    await load()
    if (type === 'category') setNewCat('')
    else setNewTool('')
  }

  const deleteTag = async (type: 'category' | 'tool', id: string) => {
    await fetch('/api/admin/tags', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, id }),
    })
    await load()
  }

  const TagList = ({
    items,
    type,
    newValue,
    onNewChange,
    onAdd,
    onDelete,
  }: {
    items: (Category | Tool)[]
    type: 'category' | 'tool'
    newValue: string
    onNewChange: (v: string) => void
    onAdd: () => void
    onDelete: (id: string) => void
  }) => (
    <div>
      <h3 className="text-white font-bold text-sm mb-3 capitalize">
        {type === 'category' ? 'Categories' : 'AI Tools'}
      </h3>
      <div className="bg-dark-surface border border-dark-border rounded-xl overflow-hidden">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between px-4 py-2.5 border-b border-dark-border last:border-none">
            <span className="text-white/80 text-sm">{item.name}</span>
            <button onClick={() => onDelete(item.id)}
              className="text-white/20 hover:text-red-400 transition-colors">
              <Trash2 size={13} />
            </button>
          </div>
        ))}
        {/* Add new */}
        <div className="flex gap-2 p-3 border-t border-dark-border">
          <input
            type="text"
            placeholder="New name..."
            value={newValue}
            onChange={(e) => onNewChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onAdd()}
            className="flex-1 bg-dark-elevated border border-dark-border text-white placeholder-white/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-papaya-green"
          />
          <button onClick={onAdd}
            className="bg-papaya-green hover:bg-papaya-green-hover text-black p-2 rounded-lg transition-colors">
            <Plus size={14} />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="grid grid-cols-2 gap-6 max-w-2xl">
      <TagList
        items={categories}
        type="category"
        newValue={newCat}
        onNewChange={setNewCat}
        onAdd={() => addTag('category', newCat)}
        onDelete={(id) => deleteTag('category', id)}
      />
      <TagList
        items={tools}
        type="tool"
        newValue={newTool}
        onNewChange={setNewTool}
        onAdd={() => addTag('tool', newTool)}
        onDelete={(id) => deleteTag('tool', id)}
      />
    </div>
  )
}
