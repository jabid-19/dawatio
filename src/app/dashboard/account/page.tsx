'use client'

import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { UserAvatar } from '@/components/dashboard/Sidebar'
import Button from '@/components/ui/Button'
import LanguageSwitch from '@/components/ui/LanguageSwitch'
import { useAuth } from '@/lib/auth-context'
import { useLanguage } from '@/lib/language-context'

export default function AccountPage() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()

  function handleLogout() {
    logout()
    router.push('/')
  }

  if (!user) return null

  return (
    <div className="max-w-xl p-5 lg:p-8">
      <h1 className="font-festive text-3xl font-bold">{t.dash.nav.account}</h1>

      <div className="my-6 divide-y divide-border rounded-3xl border border-border bg-surface">
        <div className="flex items-center gap-4 p-5">
          <UserAvatar name={user.name} className="size-14 text-xl" />
          <div className="min-w-0">
            <p className="truncate font-festive text-xl font-bold">{user.name}</p>
            <p className="truncate text-ink-muted">{user.email}</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 p-5">
          <div>
            <h2 className="font-festive text-lg font-bold">{t.dash.accountPage.language}</h2>
            <p className="text-ink-muted">{t.dash.accountPage.languageText}</p>
          </div>
          <LanguageSwitch className="shrink-0 border-2 border-border hover:border-ink" />
        </div>
      </div>

      <Button variant="outline" onClick={handleLogout}>
        <LogOut className="size-4" aria-hidden="true" />
        {t.dash.logout}
      </Button>
    </div>
  )
}
