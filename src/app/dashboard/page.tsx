'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getAllEvents } from '@/lib/events-store'
import { DawatEvent } from '@/lib/dummy-data'
import EventCard from '@/components/dashboard/EventCard'
import EmptyState from '@/components/dashboard/EmptyState'
import { buttonClass } from '@/components/ui/Button'
import { useLanguage } from '@/lib/language-context'
import { stagger, fadeUp } from '@/lib/motion'

export default function DashboardPage() {
  const { t } = useLanguage()
  const [events, setEvents] = useState<DawatEvent[] | null>(null)

  useEffect(() => {
    setEvents(getAllEvents())
  }, [])

  if (!events) return null

  return (
    <div className="p-5 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-festive text-3xl font-bold">{t.dash.nav.events}</h1>
        <Link href="/dashboard/create" className={buttonClass()}>
          <Plus className="size-5" aria-hidden="true" />
          {t.dash.nav.create}
        </Link>
      </div>

      {events.length === 0 ? (
        <EmptyState />
      ) : (
        <motion.div
          className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-5"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: stagger } }}
        >
          {events.map((event) => (
            <motion.div key={event.id} variants={fadeUp}>
              <EventCard event={event} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}
