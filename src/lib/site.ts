// The public address of the site. Change it here when you buy a domain.
export const SITE_URL = 'https://dawatio.vercel.app'

export const MAX_GUEST_NAME = 40

// Guest links use whichever address the app is running on, so they always open.
// A guest's name goes after "#", which browsers never send to a server.
export function getInviteUrl(slug: string, guest?: string) {
  const origin = typeof window === 'undefined' ? SITE_URL : window.location.origin
  return `${origin}/i/${slug}${guest ? `#to=${encodeURIComponent(guest)}` : ''}`
}

export function getGuestFromUrl() {
  return new URLSearchParams(window.location.hash.slice(1)).get('to')?.trim().slice(0, MAX_GUEST_NAME) ?? ''
}

// The same link without "https://", for showing on screen.
export function getInviteLabel(slug: string) {
  return getInviteUrl(slug).replace(/^https?:\/\//, '')
}
