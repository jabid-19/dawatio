'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { CalendarHeart, CirclePlus, User, LogOut, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { AlponaBorder } from '@/components/landing/Alpona'
import LanguageSwitch from '@/components/ui/LanguageSwitch'
import { useAuth } from '@/lib/auth-context'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { key: 'events', href: '/dashboard', icon: CalendarHeart },
  { key: 'create', href: '/dashboard/create', icon: CirclePlus },
  { key: 'account', href: '/dashboard/account', icon: User },
] as const

const ROW = 'flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white'

export function UserAvatar({ name, className }: { name: string; className?: string }) {
  const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
  return (
    <div className={cn('grid size-9 shrink-0 place-items-center rounded-full bg-marigold text-sm font-bold text-plum', className)}>
      {initials}
    </div>
  )
}

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const { t } = useLanguage()

  const isActive = (href: string) => (href === '/dashboard' ? pathname !== '/dashboard/create' && pathname !== '/dashboard/account' : pathname.startsWith(href))

  function handleLogout() {
    logout()
    router.push('/')
  }

  return (
    <>
      {/* Computer: menu on the left */}
      <aside className="fixed left-0 top-0 z-30 hidden h-full w-(--menu-w) flex-col overflow-hidden bg-plum text-white transition-[width] duration-300 ease-in-out md:flex">
        <Link href="/" aria-label={t.dash.home} className="mx-auto my-5 block">
          <img src="/logo.png" alt="Dawatio" className={cn('rounded-full bg-white', collapsed ? 'size-10' : 'size-20')} />
        </Link>
        <AlponaBorder className="shrink-0 text-white/25" />

        <nav className="flex-1 space-y-1 overflow-y-auto p-2 pt-4">
          {NAV_ITEMS.map(({ key, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              title={collapsed ? t.dash.nav[key] : undefined}
              aria-current={isActive(href) ? 'page' : undefined}
              className={cn(ROW, isActive(href) && 'bg-marigold text-plum hover:bg-marigold hover:text-plum')}
            >
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              <span className={cn('truncate', collapsed && 'sr-only')}>{t.dash.nav[key]}</span>
            </Link>
          ))}
        </nav>

        <div className="space-y-1 p-2">
          {user && (
            <div className="flex items-center gap-2.5 px-1.5 py-2" title={collapsed ? user.name : undefined}>
              <UserAvatar name={user.name} />
              {!collapsed && (
                <div className="min-w-0">
                  <p className="truncate font-medium leading-tight">{user.name}</p>
                  <p className="truncate text-sm text-white/70">{user.email}</p>
                </div>
              )}
            </div>
          )}
          <LanguageSwitch iconOnly={collapsed} className={ROW} />
          <button type="button" onClick={handleLogout} title={collapsed ? t.dash.logout : undefined} className={ROW}>
            <LogOut className="size-5 shrink-0" aria-hidden="true" />
            <span className={cn('truncate', collapsed && 'sr-only')}>{t.dash.logout}</span>
          </button>
          <button type="button" onClick={onToggle} title={collapsed ? t.dash.expand : undefined} className={ROW}>
            {collapsed ? <PanelLeftOpen className="size-5 shrink-0" aria-hidden="true" /> : <PanelLeftClose className="size-5 shrink-0" aria-hidden="true" />}
            <span className={cn('truncate', collapsed && 'sr-only')}>{collapsed ? t.dash.expand : t.dash.collapse}</span>
          </button>
        </div>
      </aside>

      {/* Phone: bar at the top, menu at the bottom */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between bg-plum px-4 text-white md:hidden">
        <Link href="/" aria-label={t.dash.home}>
          <img src="/logo.png" alt="Dawatio" className="size-10 rounded-full bg-white" />
        </Link>
        <LanguageSwitch className="hover:bg-white/10" />
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
        {NAV_ITEMS.map(({ key, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(href) ? 'page' : undefined}
            className={cn('flex h-16 flex-1 flex-col items-center justify-center gap-0.5 text-sm font-medium', isActive(href) ? 'text-accent' : 'text-ink-muted')}
          >
            <Icon className="size-5" aria-hidden="true" />
            {t.dash.nav[key]}
          </Link>
        ))}
      </nav>
    </>
  )
}
