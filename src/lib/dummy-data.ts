import type { Lang } from './i18n/bn'
import type { Wording } from './i18n/invite'

export const DUMMY_USER = {
  email: 'demo@example.com',
  password: 'demo1234',
  name: 'Jabid Rahman',
  avatar: null,
}

export type EventPlan = 'free' | 'basic' | 'wedding' | 'premium'
export type EventStatus = 'published' | 'draft'
export type EventType = 'wedding' | 'birthday' | 'engagement' | 'festive' | 'corporate' | 'other'

export interface SubEvent {
  id: string
  name: string
  date: string
  time: string
  venue: string
}

export type TemplateSectionKey =
  | 'about'
  | 'countdown'
  | 'schedule'
  | 'location'
  | 'gallery'
  | 'rsvp'

export interface TemplateContent {
  sections?: Partial<Record<TemplateSectionKey, boolean>>
  galleryImages?: string[]
  video?: string // id in video-store.ts, animated designs only
}

export interface DawatEvent {
  id: string
  title: string
  type: EventType
  slug: string
  status: EventStatus
  plan: EventPlan
  createdAt: string
  eventDate: string
  expiresAt: string
  coverImage: string | null
  subEvents: SubEvent[]
  rsvpCount: number
  guestCount: number
  template: string
  colorScheme?: number
  description?: string
  templateContent?: TemplateContent
  coupleNames?: { partner1: string; partner2: string }
  // Animated designs only
  coupleParents?: { partner1: string; partner2: string }
  personName?: string
  companyName?: string
  hostName?: string
  message?: string
  // Only the animated designs can be shown in Bangla or reworded
  language?: Lang
  wording?: Wording // only the lines the host changed
}

export const DUMMY_EVENTS: DawatEvent[] = [
  {
    id: 'evt_01',
    title: 'নাদিয়া ও রাফিকের বিয়ে',
    type: 'wedding',
    slug: 'nadia-rafiq',
    status: 'published',
    plan: 'wedding',
    createdAt: '2026-12-01',
    eventDate: '2027-01-22',
    expiresAt: '2027-04-22',
    coverImage: null,
    subEvents: [
      { id: 'se_01', name: 'গায়ে হলুদ', date: '2027-01-21', time: '7:00 PM', venue: 'ধানমন্ডি, ঢাকা' },
      { id: 'se_02', name: 'আকদ', date: '2027-01-22', time: '4:30 PM', venue: 'গুলশান সোসাইটি মসজিদ, ঢাকা' },
      { id: 'se_03', name: 'বৌভাত', date: '2027-01-23', time: '1:00 PM', venue: 'সেনাকুঞ্জ, ঢাকা' },
    ],
    rsvpCount: 15,
    guestCount: 150,
    template: 'nouka',
    description: 'দুই পরিবারের সবাইকে নিয়ে আমাদের আনন্দের দিন। আপনি এলে আনন্দটা পূর্ণ হবে।',
    coupleNames: { partner1: 'নাদিয়া', partner2: 'রাফিক' },
    coupleParents: { partner1: 'আবদুল মতিন ও রেহানা বেগম', partner2: 'শফিকুর রহমান ও নাসিমা আক্তার' },
    hostName: 'রহমান পরিবার',
    templateContent: { galleryImages: [] },
    language: 'bn',
    wording: { greeting: 'আসসালামু আলাইকুম' },
  },
  {
    id: 'evt_02',
    title: 'আরিয়ানের প্রথম জন্মদিন',
    type: 'birthday',
    slug: 'aryan-first-birthday',
    status: 'published',
    plan: 'free',
    createdAt: '2026-12-10',
    eventDate: '2027-02-12',
    expiresAt: '2027-03-12',
    coverImage: null,
    subEvents: [
      { id: 'se_04', name: 'জন্মদিনের পার্টি', date: '2027-02-12', time: '4:00 PM', venue: 'উত্তরা, ঢাকা' },
    ],
    rsvpCount: 0,
    guestCount: 40,
    template: 'nagordola',
    description: 'আমাদের ছোট্ট তারার এক বছর হচ্ছে! বিকেলে কেক কাটা, খেলা আর অনেক বেলুন।',
    personName: 'আরিয়ান',
    templateContent: { galleryImages: [] },
    language: 'bn',
  },
]

export interface RSVP {
  id: string
  name: string
  phone: string
  attending: boolean
  guests?: number // people coming, the guest included
  subEventIds: string[]
  message?: string
  respondedAt: string
}

export const DUMMY_RSVPS: RSVP[] = [
  { id: 'r1', name: 'Ahmed Hossain', phone: '01711XXXXXX', attending: true, guests: 4, subEventIds: ['se_01', 'se_02', 'se_03'], respondedAt: '2026-12-05' },
  { id: 'r2', name: 'Fatema Begum', phone: '01811XXXXXX', attending: true, guests: 2, subEventIds: ['se_03'], respondedAt: '2026-12-06' },
  { id: 'r3', name: 'Karim Chowdhury', phone: '01911XXXXXX', attending: false, subEventIds: [], respondedAt: '2026-12-07' },
  { id: 'r4', name: 'Rina Akter', phone: '01712XXXXXX', attending: true, guests: 5, subEventIds: ['se_01', 'se_03'], respondedAt: '2026-12-08' },
  { id: 'r5', name: 'Shahid Islam', phone: '01812XXXXXX', attending: true, guests: 3, subEventIds: ['se_02', 'se_03'], respondedAt: '2026-12-09' },
  { id: 'r6', name: 'Nusrat Jahan', phone: '01912XXXXXX', attending: true, guests: 1, subEventIds: ['se_03'], respondedAt: '2026-12-10' },
  { id: 'r7', name: 'Rakib Hassan', phone: '01713XXXXXX', attending: false, subEventIds: [], respondedAt: '2026-12-11' },
  { id: 'r8', name: 'Sumaiya Khanam', phone: '01813XXXXXX', attending: true, guests: 2, subEventIds: ['se_01', 'se_02', 'se_03'], respondedAt: '2026-12-12' },
  { id: 'r9', name: 'Tariq Mahmud', phone: '01913XXXXXX', attending: true, guests: 4, subEventIds: ['se_03'], respondedAt: '2026-12-13' },
  { id: 'r10', name: 'Aisha Rahman', phone: '01714XXXXXX', attending: true, guests: 6, subEventIds: ['se_01', 'se_03'], respondedAt: '2026-12-14' },
  { id: 'r11', name: 'Farhan Kabir', phone: '01814XXXXXX', attending: false, subEventIds: [], respondedAt: '2026-12-15' },
  { id: 'r12', name: 'Mitu Akhter', phone: '01914XXXXXX', attending: true, guests: 2, subEventIds: ['se_02', 'se_03'], respondedAt: '2026-12-16' },
  { id: 'r13', name: 'Imran Khan', phone: '01715XXXXXX', attending: true, guests: 3, subEventIds: ['se_03'], respondedAt: '2026-12-17' },
  { id: 'r14', name: 'Sadia Afrin', phone: '01815XXXXXX', attending: true, guests: 1, subEventIds: ['se_01', 'se_02', 'se_03'], respondedAt: '2026-12-18' },
  { id: 'r15', name: 'Zahir Uddin', phone: '01915XXXXXX', attending: true, guests: 4, subEventIds: ['se_03'], respondedAt: '2026-12-19' },
]

export interface Template {
  id: string
  name: string
  nameBn?: string
  // Opens with a tap and moves. Listed first everywhere.
  animated?: boolean
  category: 'wedding' | 'birthday' | 'corporate' | 'engagement' | 'festive' | 'other' | 'all'
  isPremium: boolean
  primaryColor: string
  accentColor: string
  defaultCover?: string | null
  // Hidden designs can't be picked, but events that already use them still open.
  hidden?: boolean
}

export const TEMPLATES: Template[] = [
  // Animated, in Bangla or English
  { id: 'salam',        name: 'Golden Calligraphy', nameBn: 'সোনালি ক্যালিগ্রাফি', animated: true, category: 'wedding', isPremium: false, primaryColor: '#17357C', accentColor: '#E9B44C', defaultCover: null },
  { id: 'holud',        name: 'Marigold Curtain', nameBn: 'গাঁদার পর্দা',   animated: true, category: 'wedding',    isPremium: false, primaryColor: '#D81B72', accentColor: '#FFC629', defaultCover: null },
  { id: 'nouka',        name: 'Sailing Boat',     nameBn: 'পালতোলা নৌকা', animated: true, category: 'wedding',    isPremium: true,  primaryColor: '#B3122D', accentColor: '#FFB52E', defaultCover: null },
  { id: 'nikah',        name: 'Star Lattice',     nameBn: 'তারার জালি',    animated: true, category: 'wedding',    isPremium: true,  primaryColor: '#0B5E4A', accentColor: '#E9B44C', defaultCover: null },
  { id: 'boubhat',      name: 'Biryani Pot',      nameBn: 'দমের ডেগ',      animated: true, category: 'wedding',    isPremium: true,  primaryColor: '#5B1E8C', accentColor: '#FFB52E', defaultCover: null },
  { id: 'paan',         name: 'Paan Leaf',        nameBn: 'পানচিনি',       animated: true, category: 'engagement', isPremium: false, primaryColor: '#E0246F', accentColor: '#0F7B4F', defaultCover: null },
  { id: 'nagordola',    name: 'Fairground Wheel', nameBn: 'নাগরদোলা',     animated: true, category: 'birthday',   isPremium: false, primaryColor: '#0E9AA7', accentColor: '#FFD23F', defaultCover: null },
  { id: 'chandraat',    name: 'Moon Night',       nameBn: 'চাঁদ রাত',       animated: true, category: 'festive',    isPremium: false, primaryColor: '#1B2A6B', accentColor: '#FFC247', defaultCover: null },
  { id: 'kashphul',     name: 'Kash Flowers',     nameBn: 'কাশফুল',        animated: true, category: 'festive',    isPremium: true,  primaryColor: '#2F8FD8', accentColor: '#C8102E', defaultCover: null },
  { id: 'kantha',       name: 'Nakshi Kantha',    nameBn: 'নকশিকাঁথা',     animated: true, category: 'other',      isPremium: false, primaryColor: '#C22F2F', accentColor: '#FFC247', defaultCover: null },
  { id: 'udbodhon',     name: 'Ribbon Cutting',   nameBn: 'ফিতা কাটা',     animated: true, category: 'corporate',  isPremium: false, primaryColor: '#1F4FD8', accentColor: '#FF7A2F', defaultCover: null },
  // Wedding
  { id: 'bloom',        name: 'Bloom',         category: 'wedding',    isPremium: false, primaryColor: '#C9622F', accentColor: '#D4A853', defaultCover: null },
  { id: 'midnight',     name: 'Midnight',      category: 'wedding',    isPremium: true,  primaryColor: '#C5AA6A', accentColor: '#E8D5A3', defaultCover: null },
  { id: 'minimaa',      name: 'Minimaa',       category: 'wedding',    isPremium: true,  primaryColor: '#1A1A1A', accentColor: '#C9622F', defaultCover: null },
  { id: 'garden',       name: 'Garden',        category: 'wedding',    isPremium: true,  primaryColor: '#3D6B4F', accentColor: '#D4A853', defaultCover: null },
  { id: 'royal',        name: 'Royal',         category: 'wedding',    isPremium: true,  primaryColor: '#5B2C6F', accentColor: '#D4A853', defaultCover: null },
  // Birthday
  { id: 'confetti',     name: 'Confetti',      category: 'birthday',   isPremium: false, primaryColor: '#E85D9A', accentColor: '#F5C842', defaultCover: null },
  { id: 'neon',         name: 'Neon',          category: 'birthday',   isPremium: true,  primaryColor: '#FF2D95', accentColor: '#00D4FF', defaultCover: null, hidden: true },
  { id: 'pastel-dream', name: 'Pastel Dream',  category: 'birthday',   isPremium: true,  primaryColor: '#F8B4D9', accentColor: '#D4B8FF', defaultCover: null },
  { id: 'bold-loud',    name: 'Bold & Loud',   category: 'birthday',   isPremium: true,  primaryColor: '#FF6B2B', accentColor: '#AAFF00', defaultCover: null, hidden: true },
  { id: 'elegant-age',  name: 'Elegant Age',   category: 'birthday',   isPremium: true,  primaryColor: '#1A1A2E', accentColor: '#C9A84C', defaultCover: null, hidden: true },
  // Corporate
  { id: 'clean-desk',   name: 'Clean Desk',    category: 'corporate',  isPremium: false, primaryColor: '#1E3A5F', accentColor: '#2C7BE5', defaultCover: null, hidden: true },
  { id: 'summit',       name: 'Summit',        category: 'corporate',  isPremium: true,  primaryColor: '#0D0D0D', accentColor: '#00C2FF', defaultCover: null, hidden: true },
  { id: 'boardroom',    name: 'Boardroom',     category: 'corporate',  isPremium: true,  primaryColor: '#1C1C1C', accentColor: '#B8860B', defaultCover: null, hidden: true },
  { id: 'launch',       name: 'Launch',        category: 'corporate',  isPremium: true,  primaryColor: '#0D4B5F', accentColor: '#FF6B35', defaultCover: null, hidden: true },
  { id: 'gala-night',   name: 'Gala Night',    category: 'corporate',  isPremium: true,  primaryColor: '#D4A853', accentColor: '#F2E6C9', defaultCover: null, hidden: true },
  // Engagement
  { id: 'first-yes',    name: 'First Yes',     category: 'engagement', isPremium: false, primaryColor: '#D4727A', accentColor: '#C9A84C', defaultCover: null },
  { id: 'golden-ring',  name: 'Golden Ring',   category: 'engagement', isPremium: true,  primaryColor: '#C9A84C', accentColor: '#B8960C', defaultCover: null },
  { id: 'modern-love',  name: 'Modern Love',   category: 'engagement', isPremium: true,  primaryColor: '#C9622F', accentColor: '#3D6B4F', defaultCover: null },
  { id: 'story',        name: 'Story',         category: 'engagement', isPremium: true,  primaryColor: '#7B5C3A', accentColor: '#C9A875', defaultCover: null },
  { id: 'celestial',    name: 'Celestial',     category: 'engagement', isPremium: true,  primaryColor: '#C0C8E8', accentColor: '#E8A0B0', defaultCover: null },
  // Festive
  { id: 'crescent',       name: 'Crescent',        category: 'festive', isPremium: false, primaryColor: '#2D7A4F', accentColor: '#C9A84C', defaultCover: null },
  { id: 'lantern',        name: 'Lantern',         category: 'festive', isPremium: true,  primaryColor: '#1B6B6B', accentColor: '#E8A030', defaultCover: null },
  { id: 'iftar-table',   name: 'Iftar Table',     category: 'festive', isPremium: true,  primaryColor: '#D4622F', accentColor: '#E8A030', defaultCover: null },
  { id: 'geometric',     name: 'Geometric',       category: 'festive', isPremium: true,  primaryColor: '#2D7A4F', accentColor: '#C9A84C', defaultCover: null, hidden: true },
  { id: 'festive-night', name: 'Festive Night',   category: 'festive', isPremium: true,  primaryColor: '#C9A84C', accentColor: '#8B1A2B', defaultCover: null },
  { id: 'puja-diyas',    name: 'Diyas',           category: 'festive', isPremium: true,  primaryColor: '#D4622F', accentColor: '#E8A030', defaultCover: null },
  { id: 'puja-mandap',   name: 'Floral Mandap',   category: 'festive', isPremium: true,  primaryColor: '#C9622F', accentColor: '#D4A853', defaultCover: null },
  { id: 'puja-gold',     name: 'Golden Prayer',   category: 'festive', isPremium: true,  primaryColor: '#8B1A2B', accentColor: '#D4A853', defaultCover: null },
  { id: 'nye-gala',      name: 'Midnight Gala',   category: 'festive', isPremium: true,  primaryColor: '#D4A853', accentColor: '#F2E6C9', defaultCover: null },
  { id: 'nye-fireworks', name: 'Fireworks Night', category: 'festive', isPremium: true,  primaryColor: '#1E3A8A', accentColor: '#D4A853', defaultCover: null },
  { id: 'nye-glam',      name: 'Midnight Glam',   category: 'festive', isPremium: true,  primaryColor: '#1A1A1A', accentColor: '#C0C0C8', defaultCover: null },
  // Other
  { id: 'simple',       name: 'Simple',        category: 'other',      isPremium: false, primaryColor: '#1A1A1A', accentColor: '#C9622F', defaultCover: null },
  { id: 'reunion',      name: 'Reunion',       category: 'other',      isPremium: true,  primaryColor: '#7B5C3A', accentColor: '#D4A853', defaultCover: null },
  { id: 'graduation',   name: 'Graduation',    category: 'other',      isPremium: true,  primaryColor: '#1E3A8A', accentColor: '#C9A84C', defaultCover: null },
  { id: 'housewarming', name: 'Housewarming',  category: 'other',      isPremium: true,  primaryColor: '#C9622F', accentColor: '#3D6B4F', defaultCover: null },
  { id: 'anniversary',  name: 'Anniversary',   category: 'other',      isPremium: true,  primaryColor: '#8B1A2B', accentColor: '#C9A84C', defaultCover: null },
]

// The older static designs are hidden for now. To bring them back, remove "t.animated &&".
export const VISIBLE_TEMPLATES = TEMPLATES.filter((t) => t.animated && !t.hidden)
export const ANIMATED_TEMPLATES = VISIBLE_TEMPLATES.filter((t) => t.animated)

export const PLAN_ORDER: Record<EventPlan, number> = {
  free: 0,
  basic: 1,
  wedding: 2,
  premium: 3,
}

export function planSatisfies(current: EventPlan, required: EventPlan): boolean {
  return PLAN_ORDER[current] >= PLAN_ORDER[required]
}

export const PLAN_PRICES: Record<EventPlan, string> = {
  free: 'Free',
  basic: '৳299',
  wedding: '৳599',
  premium: '৳999',
}
