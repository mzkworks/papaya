import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase'
import AdminTabs from '@/components/admin/AdminTabs'

export default async function AdminPage() {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="max-w-screen-lg mx-auto px-6 py-8">
      <div className="flex items-baseline gap-3 mb-8">
        <h1 className="text-white font-black text-2xl">PROMPT SOCIETY</h1>
        <span className="text-white/20 text-sm">Admin</span>
      </div>
      <AdminTabs />
    </div>
  )
}
