import { cookies } from 'next/headers'
import type { Lang } from './bn'

// Bangla unless the visitor has switched to English.
export async function getLang(): Promise<Lang> {
  return (await cookies()).get('lang')?.value === 'en' ? 'en' : 'bn'
}
