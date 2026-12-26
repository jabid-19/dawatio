'use client'

import { isAnimated } from '@/components/templates/animated/AnimatedInvite'
import { useLanguage } from '@/lib/language-context'
import type { SectionKey } from '@/lib/schemas/event'
import CoverUpload from './CoverUpload'
import { GalleryUploader } from './GalleryUploader'
import { VideoUploader } from './VideoUploader'

interface Media {
  coverImage: string | null
  galleryImages: string[]
  video?: string
}

interface MediaFieldsProps {
  template: string
  sections: SectionKey[]
  value: Media
  onChange: (patch: Partial<Media>) => void
}

const HEADING = 'mb-1.5 font-festive text-2xl font-bold'

// Photos and video, used both when making and when editing an invitation.
export function MediaFields({ template, sections, value, onChange }: MediaFieldsProps) {
  const { t } = useLanguage()
  const animated = isAnimated(template)

  return (
    <>
      {animated && (
        <div>
          <h2 className={HEADING}>{t.create.mainPhoto}</h2>
          <p className="mb-3 text-ink-muted">{t.create.mainPhotoText}</p>
          <CoverUpload value={value.coverImage} fallback={null} onChange={(coverImage) => onChange({ coverImage })} />
        </div>
      )}
      {sections.includes('gallery') && (
        <div>
          <h2 className={HEADING}>{t.create.sections.gallery}</h2>
          <GalleryUploader images={value.galleryImages} onChange={(galleryImages) => onChange({ galleryImages })} />
        </div>
      )}
      {animated && (
        <div>
          <h2 className={HEADING}>{t.create.video}</h2>
          <VideoUploader value={value.video} onChange={(video) => onChange({ video })} />
        </div>
      )}
    </>
  )
}
