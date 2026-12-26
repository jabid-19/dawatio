'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { DUMMY_USER } from '@/lib/dummy-data'
import { useLanguage } from '@/lib/language-context'
import Button from '@/components/ui/Button'
import DemoNote from '@/components/ui/DemoNote'
import Input from '@/components/ui/Input'

export default function RegisterPage() {
  const { login } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [success, setSuccess] = useState(false)

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: '' }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = t.auth.nameError
    if (!form.email.includes('@')) errs.email = t.auth.emailError
    if (form.password.length < 6) errs.password = t.auth.passwordError
    if (form.password !== form.confirm) errs.confirm = t.auth.confirmError
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    // There are no real accounts yet, so everyone enters the demo one.
    login(DUMMY_USER.email, DUMMY_USER.password)
    setSuccess(true)
    await new Promise((r) => setTimeout(r, 1000))
    router.push('/dashboard/welcome')
  }

  if (success) {
    return (
      <div role="status" className="flex flex-col items-center py-8 text-center">
        <CheckCircle2 className="size-16 text-success" aria-hidden="true" />
        <p className="mt-4 font-festive text-3xl font-bold">{t.auth.done}</p>
        <p className="text-lg text-ink-muted">{t.auth.doneText}</p>
      </div>
    )
  }

  return (
    <>
      <h1 className="font-festive text-4xl font-bold leading-normal">{t.auth.registerTitle}</h1>
      <p className="mb-4 text-lg text-ink-muted">{t.auth.registerText}</p>
      <DemoNote className="mb-6">{t.auth.demoRegister}</DemoNote>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input id="name" label={t.auth.name} value={form.name} onChange={(e) => update('name', e.target.value)} error={errors.name} required autoComplete="name" />
        <Input id="email" label={t.auth.email} type="email" value={form.email} onChange={(e) => update('email', e.target.value)} error={errors.email} required autoComplete="email" />
        <Input
          id="password"
          label={t.auth.password}
          type={showPassword ? 'text' : 'password'}
          value={form.password}
          onChange={(e) => update('password', e.target.value)}
          error={errors.password}
          helper={t.auth.passwordRule}
          required
          autoComplete="new-password"
        />
        <Input
          id="confirm"
          label={t.auth.confirm}
          type={showPassword ? 'text' : 'password'}
          value={form.confirm}
          onChange={(e) => update('confirm', e.target.value)}
          error={errors.confirm}
          required
          autoComplete="new-password"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="flex min-h-11 cursor-pointer items-center gap-2 text-ink-muted hover:text-ink"
        >
          {showPassword ? <EyeOff className="size-5" aria-hidden="true" /> : <Eye className="size-5" aria-hidden="true" />}
          {showPassword ? t.auth.hidePassword : t.auth.showPassword}
        </button>

        <Button type="submit" className="w-full" size="lg">{t.auth.register}</Button>
      </form>

      <p className="mt-4 text-center">
        {t.auth.haveAccount}{' '}
        <Link href="/login" className="inline-block py-2 font-semibold text-accent underline underline-offset-4">{t.auth.login}</Link>
      </p>
    </>
  )
}
