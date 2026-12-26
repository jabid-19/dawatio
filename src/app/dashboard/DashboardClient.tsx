'use client'

import { CSSProperties, ReactNode, useState, useEffect } from 'react'
import Sidebar from '@/components/dashboard/Sidebar'
import { useRequireAuth } from '@/lib/auth-context'

export default function DashboardClient({ children }: { children: ReactNode }) {
  const { isLoading } = useRequireAuth()
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('sidebar-collapsed')
    if (stored === 'true') setCollapsed(true)
  }, [])

  function handleToggle() {
    const next = !collapsed
    setCollapsed(next)
    localStorage.setItem('sidebar-collapsed', String(next))
  }

  if (isLoading) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-cream">
        <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div
      className="min-h-dvh bg-cream font-reading text-ink"
      style={{ '--menu-w': collapsed ? '64px' : '220px' } as CSSProperties}
    >
      <Sidebar collapsed={collapsed} onToggle={handleToggle} />
      <main className="min-h-dvh pb-20 pt-14 transition-[margin] duration-300 ease-in-out md:ml-(--menu-w) md:pb-0 md:pt-0">
        {children}
      </main>
    </div>
  )
}
