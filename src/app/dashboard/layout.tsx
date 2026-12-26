import type { Metadata } from 'next'
import { ReactNode } from 'react'
import { bn } from '@/lib/i18n/bn'
import { en } from '@/lib/i18n/en'
import { getLang } from '@/lib/i18n/server'
import DashboardClient from './DashboardClient'

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getLang()) === 'bn' ? bn : en
  return { title: t.dash.nav.events, robots: { index: false, follow: false } }
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardClient>{children}</DashboardClient>
}
