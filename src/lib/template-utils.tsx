'use client'

import { DawatEvent, Template } from '@/lib/dummy-data'
import { designText } from '@/lib/i18n/invite'
import type { Lang } from '@/lib/i18n/bn'
import NewTemplateRenderer from '@/components/templates/TemplateRenderer'

// Re-export the new TemplateRenderer under the same name so all consumers work unchanged
export { NewTemplateRenderer as TemplateRenderer }

// Category → event type mapping for preview events
const CATEGORY_EVENT_TYPE: Record<Template['category'], DawatEvent['type']> = {
  wedding:    'wedding',
  birthday:   'birthday',
  corporate:  'corporate',
  engagement: 'engagement',
  festive:    'festive',
  other:      'other',
  all:        'other',
}

function makeSyntheticEvent(type: DawatEvent['type'], templateId: string): DawatEvent {
  const titles: Record<DawatEvent['type'], string> = {
    wedding:    'Nadia & Rafiq Wedding',
    birthday:   "Aryan's 1st Birthday",
    corporate:  'Annual Leadership Summit',
    engagement: 'Laila & Hassan Engagement',
    festive:    'Festive Celebration',
    other:      'Special Celebration',
  }
  return {
    id: `preview_${templateId}`,
    title: titles[type] ?? 'Your Event',
    type,
    slug: `preview-${templateId}`,
    status: 'draft',
    plan: 'free',
    createdAt: '2027-01-01',
    eventDate: '2027-06-15',
    expiresAt: '2027-09-15',
    coverImage: null,
    subEvents: [
      { id: 'se_p1', name: 'Main Event', date: '15 June 2027', time: '6:00 PM', venue: 'Grand Venue, Dhaka' },
      { id: 'se_p2', name: 'After Party', date: '15 June 2027', time: '9:00 PM', venue: 'Rooftop Lounge, Dhaka' },
    ],
    rsvpCount: 0,
    guestCount: 100,
    template: templateId,
    description: 'A wonderful celebration bringing loved ones together.',
  }
}

const SAMPLE_TIMES = ['6:00 PM', '1:00 PM']

function makeAnimatedSample(type: DawatEvent['type'], templateId: string, language: Lang): DawatEvent {
  const { events, venue, ...sample } = designText[templateId][language].sample
  const eventDate = '2027-02-19'
  return {
    ...makeSyntheticEvent(type, templateId),
    ...sample,
    language,
    eventDate,
    subEvents: events.map((name, i) => ({ id: `se_p${i}`, name, date: i ? '2027-02-21' : eventDate, time: SAMPLE_TIMES[i], venue })),
  }
}

export function getTemplateName(template: Template, lang: Lang) {
  return (lang === 'bn' && template.nameBn) || template.name
}

export function getPreviewEvent(template: Template, lang: Lang = 'bn'): DawatEvent {
  const type = CATEGORY_EVENT_TYPE[template.category]
  if (template.animated) return makeAnimatedSample(type, template.id, lang)
  return makeSyntheticEvent(type, template.id)
}
