'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { useLanguage } from '@/lib/language-context'
import Button from '@/components/ui/Button'
import DemoNote from '@/components/ui/DemoNote'
import Input from '@/components/ui/Input'

export default function LoginPage() {
  const { login } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (login(email.trim(), password)) router.push('/dashboard')
    else setError(true)
  }

  return (
    <>
      <h1 className="font-festive text-4xl font-bold leading-normal">{t.auth.loginTitle}</h1>
      <p className="mb-6 text-lg text-ink-muted">{t.auth.loginText}</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input id="email" label={t.auth.email} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        <div className="relative">
          <Input
            id="password"
            label={t.auth.password}
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            className="pr-14"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute bottom-0 right-0 grid size-12 cursor-pointer place-items-center text-ink-muted hover:text-ink"
            aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
          >
            {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        </div>

        {error && <p role="alert" className="font-medium text-danger">{t.auth.wrong}</p>}

        <Button type="submit" className="w-full" size="lg">{t.auth.login}</Button>
      </form>

      <p className="mt-4 text-center">
        {t.auth.noAccount}{' '}
        <Link href="/register" className="inline-block py-2 font-semibold text-accent underline underline-offset-4">{t.auth.register}</Link>
      </p>

      <DemoNote className="mt-4">
        {t.auth.demo} <span className="block font-mono text-sm">demo@example.com, demo1234</span>
      </DemoNote>
    </>
  )
}
