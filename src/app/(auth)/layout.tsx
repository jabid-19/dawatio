import type { Metadata } from 'next'
import { ReactNode } from 'react'
import { bn } from '@/lib/i18n/bn'
import { en } from '@/lib/i18n/en'
import { getLang } from '@/lib/i18n/server'
import AuthClient from './AuthClient'

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getLang()) === 'bn' ? bn : en
  return { title: t.nav.login, robots: { index: false, follow: false } }
}

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AuthClient>{children}</AuthClient>
}
