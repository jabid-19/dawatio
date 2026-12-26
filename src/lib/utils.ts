import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function daysUntil(dateStr: string): number {
  const now = new Date()
  // Compare calendar days, so the day of the event counts as 0
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((new Date(dateStr).getTime() - today) / (1000 * 60 * 60 * 24))
}
