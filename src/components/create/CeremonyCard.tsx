'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Trash2 } from 'lucide-react'
import Input from '@/components/ui/Input'
import { formatHijriDate } from '@/lib/useHijriDate'
import { digits } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'
import { easeOut } from '@/lib/motion'

export interface SubEvent {
  id: string
  name: string
  date: string  // YYYY-MM-DD
  time: string  // e.g. "6:00 PM"
  venue: string
}

interface CeremonyCardProps {
  ceremony: SubEvent
  index: number
  canRemove: boolean
  onChange: (updated: SubEvent) => void
  onRemove: () => void
}

function parseTime(time: string): { hour: string; minute: string; period: string } {
  if (!time) return { hour: '6', minute: '00', period: 'PM' }
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (!match) return { hour: '6', minute: '00', period: 'PM' }
  return { hour: match[1], minute: match[2], period: match[3].toUpperCase() }
}

function serializeTime(hour: string, minute: string, period: string): string {
  return `${hour}:${minute} ${period}`
}

export default function CeremonyCard({
  ceremony,
  index,
  canRemove,
  onChange,
  onRemove,
}: CeremonyCardProps) {
  const { t, lang } = useLanguage()
  const [expanded, setExpanded] = useState(true)

  const { hour, minute, period } = parseTime(ceremony.time)
  const hijri = formatHijriDate(ceremony.date, lang)

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange({ ...ceremony, name: e.target.value })
  }

  function handleDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange({ ...ceremony, date: e.target.value })
  }

  function handleVenueChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange({ ...ceremony, venue: e.target.value })
  }

  function handleTimeChange(field: 'hour' | 'minute' | 'period', value: string) {
    const newHour = field === 'hour' ? value : hour
    const newMinute = field === 'minute' ? value : minute
    const newPeriod = field === 'period' ? value : period
    onChange({ ...ceremony, time: serializeTime(newHour, newMinute, newPeriod) })
  }

  const selectClass =
    'h-12 min-w-16 rounded-xl border border-border bg-surface px-3 text-base text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent transition-colors appearance-none cursor-pointer'

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 mb-3">
      {/* Header row */}
      <div
        className="flex items-center gap-2 cursor-pointer select-none"
        onClick={() => setExpanded((prev) => !prev)}
        role="button"
        aria-expanded={expanded}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setExpanded((prev) => !prev)
          }
        }}
      >
        <input
          value={ceremony.name}
          onChange={handleNameChange}
          onClick={(e) => e.stopPropagation()}
          className="flex-1 font-festive text-xl font-bold text-ink bg-transparent border-none outline-none focus:underline min-w-0"
          placeholder={`${t.create.ceremony} ${digits(index + 1, lang)}`}
          aria-label={t.create.ceremony}
        />
        <div className="flex items-center gap-1 shrink-0">
          {canRemove && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onRemove()
              }}
              className="grid size-11 cursor-pointer place-items-center text-ink-light hover:text-danger transition-colors"
              aria-label={t.create.removeCeremony}
            >
              <Trash2 size={16} />
            </button>
          )}
          <ChevronDown
            size={18}
            className="text-ink-muted transition-transform duration-200"
            style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms ease' }}
          />
        </div>
      </div>

      {/* Expandable body */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: easeOut }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3 pt-3">
              {/* Date */}
              <div>
                <Input
                  type="date"
                  label={t.create.ceremonyDate}
                  id={`ceremony-date-${ceremony.id}`}
                  value={ceremony.date}
                  onChange={handleDateChange}
                />
                {hijri && (
                  <p className="text-sm text-ink-muted mt-1">{hijri}</p>
                )}
              </div>

              {/* Time */}
              <div className="flex flex-col gap-1.5">
                <p className="font-medium text-ink">{t.create.time}</p>
                <div className="flex gap-2">
                  <select
                    value={hour}
                    onChange={(e) => handleTimeChange('hour', e.target.value)}
                    className={selectClass}
                    aria-label={t.create.hour}
                  >
                    {Array.from({ length: 12 }, (_, i) => String(i + 1)).map((h) => (
                      <option key={h} value={h}>{digits(h, lang)}</option>
                    ))}
                  </select>
                  <select
                    value={minute}
                    onChange={(e) => handleTimeChange('minute', e.target.value)}
                    className={selectClass}
                    aria-label={t.create.minute}
                  >
                    {['00', '15', '30', '45'].map((m) => (
                      <option key={m} value={m}>{digits(m, lang)}</option>
                    ))}
                  </select>
                  <select
                    value={period}
                    onChange={(e) => handleTimeChange('period', e.target.value)}
                    className={selectClass}
                    aria-label="AM/PM"
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>
              </div>

              {/* Venue */}
              <Input
                label={t.create.venue}
                id={`ceremony-venue-${ceremony.id}`}
                value={ceremony.venue}
                onChange={handleVenueChange}
                placeholder={t.create.venueExample}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
