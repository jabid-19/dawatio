'use client'

import { useEffect, useRef, useState } from 'react'
import { Film, X } from 'lucide-react'
import { toast } from 'sonner'
import { useLanguage } from '@/lib/language-context'
import { saveVideo, useVideoUrl } from '@/lib/video-store'

const MAX_MB = 50

// Some phone videos don't open in every browser, so try it before keeping it.
function canPlay(file: File): Promise<boolean> {
  const url = URL.createObjectURL(file)
  const video = document.createElement('video')
  return new Promise<boolean>((resolve) => {
    video.onloadedmetadata = () => resolve(video.videoWidth > 0)
    video.onerror = () => resolve(false)
    video.preload = 'metadata'
    video.src = url
  }).finally(() => URL.revokeObjectURL(url))
}

interface VideoUploaderProps {
  value: string | undefined
  onChange: (id: string | undefined) => void
}

export function VideoUploader({ value, onChange }: VideoUploaderProps) {
  const { t, num } = useLanguage()
  const inputRef = useRef<HTMLInputElement>(null)
  const [saving, setSaving] = useState(false)
  const url = useVideoUrl(value)

  // Saving takes a moment, and the form may change meanwhile
  const latest = useRef(onChange)
  useEffect(() => {
    latest.current = onChange
  })

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.size > MAX_MB * 1024 * 1024) return toast.error(t.create.videoSize(num(MAX_MB)))
    setSaving(true)
    try {
      if (await canPlay(file)) latest.current(await saveVideo(file))
      else toast.error(t.create.videoError)
    } catch {
      toast.error(t.create.saveError)
    }
    setSaving(false)
  }

  return (
    <div className="space-y-3">
      <p className="text-ink-muted">{t.create.videoText(num(MAX_MB))}</p>
      {value && url ? (
        <div className="relative w-fit overflow-hidden rounded-xl">
          <video src={url} muted playsInline controls className="max-h-72 max-w-full bg-black" />
          <button
            type="button"
            onClick={() => onChange(undefined)}
            aria-label={t.create.removeVideo}
            className="absolute right-0 top-0 grid size-11 cursor-pointer place-items-center rounded-bl-xl bg-black/50 text-white transition-colors hover:bg-black/60"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={saving}
          className="flex h-28 w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-border bg-surface text-ink-muted transition-colors hover:border-accent hover:bg-accent/5 disabled:cursor-wait disabled:opacity-60"
        >
          <Film className="size-5" aria-hidden="true" />
          {saving ? t.create.savingVideo : t.create.addVideo}
        </button>
      )}
      <input ref={inputRef} type="file" accept="video/*" className="hidden" onChange={handleFile} aria-label={t.create.addVideo} />
    </div>
  )
}
