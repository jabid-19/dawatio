import { DUMMY_EVENTS, DUMMY_RSVPS, DawatEvent, RSVP } from './dummy-data'
import type { RSVPFormData } from './templates-data'

const STORAGE_KEY = 'dawat_events'
const UPDATES_KEY = 'dawat_event_updates' // edits to the sample events
const RSVPS_KEY = 'dawat_rsvps'
const DRAFT_KEY = 'dawat_draft_create'

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const stored = localStorage.getItem(key)
    return stored ? (JSON.parse(stored) as T) : fallback
  } catch {
    return fallback
  }
}

// Returns false when the browser has no room left, so the page can say so.
function write(key: string, value: unknown): boolean {
  if (typeof window === 'undefined') return false
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

const isSample = (id: string) => DUMMY_EVENTS.some((e) => e.id === id)

export function getAllEvents(): DawatEvent[] {
  const updates = read<Record<string, DawatEvent>>(UPDATES_KEY, {})
  const own = read<DawatEvent[]>(STORAGE_KEY, [])
  return [...own.reverse(), ...DUMMY_EVENTS.map((e) => updates[e.id] ?? e)]
}

export function getEventById(id: string): DawatEvent | undefined {
  return getAllEvents().find((e) => e.id === id)
}

export function getEventBySlug(slug: string): DawatEvent | undefined {
  return getAllEvents().find((e) => e.slug === slug)
}

export function addNewEvent(event: DawatEvent): boolean {
  return write(STORAGE_KEY, [...read<DawatEvent[]>(STORAGE_KEY, []), event])
}

export function saveEvent(event: DawatEvent): boolean {
  if (isSample(event.id)) {
    return write(UPDATES_KEY, { ...read<Record<string, DawatEvent>>(UPDATES_KEY, {}), [event.id]: event })
  }
  return write(STORAGE_KEY, read<DawatEvent[]>(STORAGE_KEY, []).map((e) => (e.id === event.id ? event : e)))
}

// The sample events always stay.
export function canDelete(id: string): boolean {
  return !isSample(id)
}

export function deleteEvent(id: string): void {
  write(STORAGE_KEY, read<DawatEvent[]>(STORAGE_KEY, []).filter((e) => e.id !== id))
  const replies = read<Record<string, RSVP[]>>(RSVPS_KEY, {})
  delete replies[id]
  write(RSVPS_KEY, replies)
}

// Newest first
export function getRsvps(eventId: string): RSVP[] {
  const saved = read<Record<string, RSVP[]>>(RSVPS_KEY, {})[eventId] ?? []
  return [...(eventId === 'evt_01' ? DUMMY_RSVPS : []), ...saved].reverse()
}

export function countPeople(replies: RSVP[]): number {
  return replies.reduce((sum, r) => sum + (r.attending ? (r.guests ?? 1) : 0), 0)
}

export function addRsvp(eventId: string, form: RSVPFormData): void {
  const all = read<Record<string, RSVP[]>>(RSVPS_KEY, {})
  const reply: RSVP = {
    id: `r_${Date.now()}`,
    name: form.name.trim(),
    phone: form.phone,
    attending: form.attending,
    guests: form.attending ? form.guests : 0,
    subEventIds: form.attending ? form.selectedSubEvents : [],
    message: form.message.trim(),
    respondedAt: new Date().toISOString().split('T')[0],
  }
  write(RSVPS_KEY, { ...all, [eventId]: [...(all[eventId] ?? []), reply] })
}

export function usesVideo(id: string): boolean {
  return [STORAGE_KEY, UPDATES_KEY, DRAFT_KEY].some((key) => localStorage.getItem(key)?.includes(id))
}

export function saveDraft(data: unknown): void {
  write(DRAFT_KEY, data)
}

export function loadDraft<T>(): T | null {
  return read<T | null>(DRAFT_KEY, null)
}

export function clearDraft(): void {
  if (typeof window !== 'undefined') localStorage.removeItem(DRAFT_KEY)
}
