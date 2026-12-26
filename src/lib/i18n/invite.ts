import type { DawatEvent } from '@/lib/dummy-data'
import type { Lang } from './bn'

// All wording that appears inside an invitation. The host picks the language for each one.
const bn = {
  tap: 'খুলতে স্পর্শ করুন',
  scroll: 'নিচে দেখুন',
  and: 'ও',
  host: 'আমন্ত্রণে',
  parents: 'বাবা ও মা',
  dear: (name: string) => `প্রিয় ${name}`,
  sections: {
    about: 'আপনাকে নিমন্ত্রণ',
    countdown: 'আর মাত্র',
    schedule: 'কবে, কোথায়',
    gallery: 'কিছু মুহূর্ত',
    video: 'ছোট্ট একটা ভিডিও',
    rsvp: 'আসছেন তো?',
  },
  map: 'ম্যাপে দেখুন',
  units: ['দিন', 'ঘণ্টা', 'মিনিট', 'সেকেন্ড'],
  rsvp: {
    name: 'আপনার নাম *',
    namePlaceholder: 'পুরো নাম লিখুন',
    phone: 'ফোন নম্বর (না দিলেও চলবে)',
    phonePlaceholder: '০১XXXXXXXXX',
    attend: 'আপনি কি আসবেন? *',
    yes: 'জি, আসব',
    no: 'আসতে পারছি না',
    guests: 'আপনাকে নিয়ে মোট কতজন আসবেন?',
    fewer: 'একজন কম',
    more: 'একজন বেশি',
    which: 'কোন কোন অনুষ্ঠানে আসবেন? *',
    message: 'কিছু লিখতে চাইলে',
    messagePlaceholder: 'শুভেচ্ছা বা দোয়া লিখুন…',
    send: 'উত্তর পাঠান',
    sending: 'পাঠানো হচ্ছে…',
    thanks: 'ধন্যবাদ! আপনার অপেক্ষায় থাকব।',
    nameError: 'আপনার নাম লিখুন',
    attendError: 'আসবেন কি না, জানান',
    whichError: 'অন্তত একটা অনুষ্ঠান বাছুন',
  },
  branding: 'Dawatio দিয়ে বানানো',
  share: 'আপনার দাওয়াত রইল। এখানে খুলে দেখুন:',
}

type InviteText = typeof bn

const en: InviteText = {
  tap: 'Tap to open',
  scroll: 'See details',
  and: '&',
  host: 'Invited by',
  parents: 'Parents',
  dear: (name) => `Dear ${name}`,
  sections: {
    about: 'You are invited',
    countdown: 'Only',
    schedule: 'When and where',
    gallery: 'A few moments',
    video: 'A short video',
    rsvp: 'Will you join us?',
  },
  map: 'Open in Maps',
  units: ['Days', 'Hours', 'Min', 'Sec'],
  rsvp: {
    name: 'Full Name *',
    namePlaceholder: 'Your name',
    phone: 'Phone (optional)',
    phonePlaceholder: 'Your phone number',
    attend: 'Will you attend? *',
    yes: "Yes, I'll be there",
    no: "Sorry, can't make it",
    guests: 'How many of you are coming, including you?',
    fewer: 'One fewer',
    more: 'One more',
    which: 'Which events will you attend? *',
    message: 'Message (optional)',
    messagePlaceholder: 'Leave a kind message…',
    send: 'Send RSVP',
    sending: 'Sending…',
    thanks: 'Thank you! We look forward to celebrating with you.',
    nameError: 'Name is required',
    attendError: 'Please select your attendance',
    whichError: 'Choose at least one event',
  },
  branding: 'Made with Dawatio',
  share: 'You are invited. Open your invitation here:',
}

export const inviteText: Record<Lang, InviteText> = { bn, en }

interface DesignText {
  opening: string // what happens when a guest taps, shown on the design card
  label: string
  line: string
  sample: Pick<DawatEvent, 'title' | 'description'> & Partial<Pick<DawatEvent, 'coupleNames' | 'personName' | 'hostName'>> & { events: string[]; venue: string }
}

// Wording that belongs to one animated design.
export const designText: Record<string, Record<Lang, DesignText>> = {
  holud: {
    bn: {
      opening: 'গাঁদার পর্দা সরলেই হলুদের আসর',
      label: 'গায়ে হলুদ',
      line: 'হলুদের রঙে রাঙাতে আপনি আসছেন তো?',
      sample: { title: 'মেহরিনের গায়ে হলুদ', personName: 'মেহরিন', description: 'গান, আড্ডা আর হলুদের রঙে কাটবে সন্ধ্যাটা। হলুদ বা কমলা কিছু পরে চলে আসুন।', hostName: 'চৌধুরী পরিবার', events: ['গায়ে হলুদ'], venue: 'ধানমন্ডি, ঢাকা' },
    },
    en: {
      opening: 'A marigold curtain parts on the holud stage',
      label: 'Gaye Holud',
      line: 'Come and colour the evening yellow with us',
      sample: { title: "Mehrin's Holud", personName: 'Mehrin', description: 'An evening of songs, laughter and turmeric. Wear something yellow or orange.', hostName: 'The Chowdhury family', events: ['Holud'], venue: 'Dhanmondi, Dhaka' },
    },
  },
  nouka: {
    bn: {
      opening: 'নৌকা এসে পাল মেলে, পালে দুজনের নাম',
      label: 'শুভ বিবাহ',
      line: 'নতুন জীবনের যাত্রায় আপনাকে পাশে চাই',
      sample: { title: 'নাদিয়া ও রাফিকের বিয়ে', coupleNames: { partner1: 'নাদিয়া', partner2: 'রাফিক' }, description: 'দুই পরিবারের সবাইকে নিয়ে আমাদের আনন্দের দিন। আপনি এলে আনন্দটা পূর্ণ হবে।', hostName: 'রহমান পরিবার', events: ['বিয়ে', 'বৌভাত'], venue: 'সেনাকুঞ্জ, ঢাকা' },
    },
    en: {
      opening: 'A boat sails in and its sail unrolls with your names',
      label: 'The Wedding Of',
      line: 'Join us as we set sail on a new life together',
      sample: { title: 'Nadia & Rafiq Wedding', coupleNames: { partner1: 'Nadia', partner2: 'Rafiq' }, description: 'A happy day with both our families. It will be complete with you there.', hostName: 'The Rahman family', events: ['Wedding', 'Reception'], venue: 'Senakunja, Dhaka' },
    },
  },
  nikah: {
    bn: {
      opening: 'তারার জালি সরে রঙিন কাচের আলো আসে',
      label: 'নিকাহর দাওয়াত',
      line: 'আপনাদের দোয়ায় শুরু হোক আমাদের নতুন জীবন',
      sample: { title: 'সারা ও ইমরানের নিকাহ', coupleNames: { partner1: 'সারা', partner2: 'ইমরান' }, description: 'আকদের পর সবার জন্য দোয়া ও মিষ্টিমুখের আয়োজন আছে।', hostName: 'হক পরিবার', events: ['আকদ'], venue: 'গুলশান সোসাইটি মসজিদ, ঢাকা' },
    },
    en: {
      opening: 'Star tiles turn away to reveal coloured glass',
      label: 'The Nikah Of',
      line: 'May our new life begin with your prayers',
      sample: { title: 'Sara & Imran Nikah', coupleNames: { partner1: 'Sara', partner2: 'Imran' }, description: 'Please stay for prayers and sweets after the akad.', hostName: 'The Haque family', events: ['Akad'], venue: 'Gulshan Society Mosque, Dhaka' },
    },
  },
  boubhat: {
    bn: {
      opening: 'ডেগের ঢাকনা উঠলে ভাপের ভেতর থেকে নাম',
      label: 'বৌভাতের দাওয়াত',
      line: 'সপরিবারে আসবেন, পাত পেড়ে অপেক্ষায় থাকব',
      sample: { title: 'তানিয়া ও আরিফের বৌভাত', coupleNames: { partner1: 'তানিয়া', partner2: 'আরিফ' }, description: 'কাচ্চি, বোরহানি আর অনেক গল্প। দুপুরের খাবারটা আমাদের সঙ্গেই হোক।', hostName: 'আহমেদ পরিবার', events: ['বৌভাত'], venue: 'উত্তরা, ঢাকা' },
    },
    en: {
      opening: 'The biryani pot opens and your names rise in the steam',
      label: 'The Bou-bhat Of',
      line: 'Bring the whole family, your plates are waiting',
      sample: { title: 'Tania & Arif Reception', coupleNames: { partner1: 'Tania', partner2: 'Arif' }, description: 'Kacchi, borhani and plenty of stories. Have lunch with us.', hostName: 'The Ahmed family', events: ['Bou-bhat'], venue: 'Uttara, Dhaka' },
    },
  },
  paan: {
    bn: {
      opening: 'আংটি খুললেই পানপাতা মেলে ধরে দুই নাম',
      label: 'পানচিনির দাওয়াত',
      line: 'পান-চিনিতে পাকা হচ্ছে কথা, থাকবেন আপনিও',
      sample: { title: 'লায়লা ও হাসানের পানচিনি', coupleNames: { partner1: 'লায়লা', partner2: 'হাসান' }, description: 'আংটি বদলের ছোট্ট আয়োজন, কাছের মানুষদের নিয়ে।', hostName: 'করিম পরিবার', events: ['পানচিনি'], venue: 'বনানী, ঢাকা' },
    },
    en: {
      opening: 'A ring slides off and the paan leaf unfolds',
      label: 'The Engagement Of',
      line: 'Paan, sweets and a promise. Be there with us',
      sample: { title: 'Laila & Hasan Engagement', coupleNames: { partner1: 'Laila', partner2: 'Hasan' }, description: 'A small ring ceremony with the people closest to us.', hostName: 'The Karim family', events: ['Paan-chini'], venue: 'Banani, Dhaka' },
    },
  },
  nagordola: {
    bn: {
      opening: 'উপহারের বাক্স খুলে ঘুরতে শুরু করে নাগরদোলা',
      label: 'শুভ জন্মদিন',
      line: 'কেক, বেলুন আর নাগরদোলা, আপনি এলেই জমবে মেলা',
      sample: { title: 'আরিয়ানের জন্মদিন', personName: 'আরিয়ান', description: 'আরিয়ানের পাঁচ বছর হচ্ছে! বিকেলে কেক কাটা, খেলা আর অনেক বেলুন।', hostName: 'আরিয়ানের আব্বু-আম্মু', events: ['জন্মদিনের পার্টি'], venue: 'মিরপুর, ঢাকা' },
    },
    en: {
      opening: 'A gift box bursts open into a fairground wheel',
      label: 'Happy Birthday',
      line: 'Cake, balloons and a big wheel. All we need is you',
      sample: { title: "Aryan's Birthday", personName: 'Aryan', description: 'Aryan is turning five! Cake, games and a lot of balloons.', hostName: "Aryan's mum and dad", events: ['Birthday party'], venue: 'Mirpur, Dhaka' },
    },
  },
  chandraat: {
    bn: {
      opening: 'মেঘ সরে চাঁদ ওঠে, জানালায় জানালায় আলো',
      label: 'ঈদ মোবারক',
      line: 'চাঁদ উঠেছে, এবার আমাদের বাড়িতে আসুন',
      sample: { title: 'ঈদের দাওয়াত', description: 'সেমাই, পোলাও আর জমিয়ে আড্ডা। বাচ্চাদের জন্য সালামিও তৈরি।', hostName: 'সিদ্দিকী পরিবার', events: ['ঈদের দুপুর'], venue: 'লালবাগ, ঢাকা' },
    },
    en: {
      opening: 'Clouds part, the moon rises and windows light up',
      label: 'Eid Mubarak',
      line: 'The moon is up. Come and celebrate at our home',
      sample: { title: 'Eid Lunch', description: 'Shemai, polao and a long, happy chat. There is salami for the children.', hostName: 'The Siddiqui family', events: ['Eid lunch'], venue: 'Lalbagh, Dhaka' },
    },
  },
  kashphul: {
    bn: {
      opening: 'কাশফুল সরলে বেজে ওঠে ঢাক',
      label: 'শারদীয় শুভেচ্ছা',
      line: 'ঢাকের তালে, কাশের দোলায় আপনার নিমন্ত্রণ',
      sample: { title: 'দুর্গাপূজার নিমন্ত্রণ', description: 'অঞ্জলি, ভোগ আর সন্ধ্যার আরতি। সবাই মিলে আনন্দ করি।', hostName: 'সেন পরিবার', events: ['অষ্টমীর অঞ্জলি', 'সন্ধ্যা আরতি'], venue: 'ওয়ারী, ঢাকা' },
    },
    en: {
      opening: 'Kash flowers bend aside and the dhak begins',
      label: 'Sharodiya Greetings',
      line: 'The dhak is playing and the kash is in bloom. Join us',
      sample: { title: 'Durga Puja', description: 'Anjali, bhog and the evening aarti, all together.', hostName: 'The Sen family', events: ['Ashtami anjali', 'Evening aarti'], venue: 'Wari, Dhaka' },
    },
  },
  kantha: {
    bn: {
      opening: 'ভাঁজ খুলে মেলে ধরে নকশিকাঁথা',
      label: 'শুভ নিমন্ত্রণ',
      line: 'আপনাদের ভালোবাসায় বোনা হোক এই দিনটি',
      sample: { title: 'আয়রার আকিকা', description: 'আমাদের ঘরে নতুন মানুষ এসেছে। ওকে দোয়া করতে আসবেন।', hostName: 'আয়রার নানা-নানি', events: ['আকিকা'], venue: 'মোহাম্মদপুর, ঢাকা' },
    },
    en: {
      opening: 'A stitched nakshi kantha quilt unfolds',
      label: 'You Are Invited',
      line: 'A day stitched together with your love',
      sample: { title: "Ayra's Aqiqah", description: 'A new little person has joined our home. Come and bless her.', hostName: "Ayra's grandparents", events: ['Aqiqah'], venue: 'Mohammadpur, Dhaka' },
    },
  },
  udbodhon: {
    bn: {
      opening: 'ফিতা কাটলেই দরজা খুলে যায়',
      label: 'শুভ উদ্বোধন',
      line: 'ফিতা কাটার মুহূর্তে আপনার উপস্থিতি কামনা করছি',
      sample: { title: 'রঙিন বইঘর', description: 'আমাদের নতুন দোকানের প্রথম দিন। প্রথম দিনের অতিথিদের জন্য ছোট্ট উপহার আছে।', hostName: 'রঙিন বইঘর', events: ['ফিতা কাটা'], venue: 'নিউ মার্কেট, ঢাকা' },
    },
    en: {
      opening: 'The ribbon is cut and the doors swing open',
      label: 'Grand Opening',
      line: 'Be with us as we cut the ribbon',
      sample: { title: 'Rongin Books', description: 'The first day of our new shop, with a small gift for opening-day guests.', hostName: 'Rongin Books', events: ['Ribbon cutting'], venue: 'New Market, Dhaka' },
    },
  },
}

// ─── Dates, times and names ───────────────────────────────────────────────────
// Written by hand so the server and every browser print the same text.

const DAYS = {
  bn: ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
}
export const MONTHS = {
  bn: ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

export function digits(value: string | number, lang: Lang) {
  return lang === 'bn' ? String(value).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]) : String(value)
}

export function inviteDate(date: string, lang: Lang) {
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return null
  return {
    weekday: DAYS[lang][d.getUTCDay()],
    day: digits(d.getUTCDate(), lang),
    month: MONTHS[lang][d.getUTCMonth()],
    year: digits(d.getUTCFullYear(), lang),
  }
}

// "22 January 2027"
export function longDate(date: string, lang: Lang) {
  const d = inviteDate(date, lang)
  return d ? `${d.day} ${d.month} ${d.year}` : ''
}

// "6:30 PM" → "সন্ধ্যা ৬:৩০"
export function inviteTime(time: string, lang: Lang) {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (lang === 'en' || !match) return digits(time, lang)
  const [, h, min, half] = match
  const hour = (Number(h) % 12) + (half.toUpperCase() === 'PM' ? 12 : 0)
  const part =
    hour < 4 ? 'রাত' : hour < 6 ? 'ভোর' : hour < 12 ? 'সকাল' : hour < 15 ? 'দুপুর' : hour < 18 ? 'বিকেল' : hour < 20 ? 'সন্ধ্যা' : 'রাত'
  return `${part} ${digits(min === '00' ? `${Number(h)}টা` : `${Number(h)}:${min}`, lang)}`
}

// Ceremony names the create form fills in by itself. They follow the language of the invitation.
const CEREMONIES: Record<string, string> = {
  Holud: 'গায়ে হলুদ',
  Akad: 'আকদ',
  Reception: 'বৌভাত',
  Ceremony: 'অনুষ্ঠান',
  'The Event': 'মূল অনুষ্ঠান',
}
for (const { bn, en } of Object.values(designText)) {
  en.sample.events.forEach((name, i) => { CEREMONIES[name] ??= bn.sample.events[i] })
}

export function defaultCeremonies(template: string, lang: Lang) {
  const names = designText[template]?.[lang].sample.events ?? [ceremonyName('Ceremony', lang)]
  return names.map((name, i) => ({ id: `se_${Date.now()}_${i}`, name, date: '', time: '6:00 PM', venue: '' }))
}

export function ceremonyName(name: string, lang: Lang) {
  if (lang === 'bn') return CEREMONIES[name] ?? name
  return Object.keys(CEREMONIES).find((en) => CEREMONIES[en] === name) ?? name
}
