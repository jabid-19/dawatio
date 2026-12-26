'use client'

import { useRef, useState } from 'react'
import { Upload, Camera, X } from 'lucide-react'
import { toast } from 'sonner'
import { useLanguage } from '@/lib/language-context'
import { resizeImage } from '@/lib/resize-image'
import { cn } from '@/lib/utils'

interface CoverUploadProps {
  value: string | null
  fallback: string | null
  onChange: (url: string | null) => void
  className?: string
}

export default function CoverUpload({
  value,
  fallback,
  onChange,
  className,
}: CoverUploadProps) {
  const { t } = useLanguage()
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  function triggerFilePicker() {
    inputRef.current?.click()
  }

  function processFile(file: File) {
    resizeImage(file).then(onChange, () => toast.error(t.create.photoError))
  }

  function handleFileInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) processFile(file)
    // Reset input so the same file can be re-selected
    e.target.value = ''
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(true)
  }

  function handleDragEnter(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(true)
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      processFile(file)
    }
  }

  const hasUpload = value !== null
  const hasFallback = fallback !== null

  return (
    <div
      className={cn(
        'relative rounded-2xl border-2 border-dashed border-border bg-surface overflow-hidden aspect-[2/1] transition-colors',
        isDragOver && !hasUpload && 'border-accent bg-accent-light/30',
        className
      )}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileInputChange}
        aria-label={t.create.cover}
      />

      {hasUpload ? (
        /* Uploaded state */
        <>
          <img
            src={value}
            alt={t.create.cover}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
            aria-label={t.create.removePhoto}
          >
            <X size={14} />
          </button>
        </>
      ) : hasFallback ? (
        /* Fallback state */
        <button
          type="button"
          onClick={triggerFilePicker}
          className="w-full h-full relative block"
        >
          <img
            src={fallback}
            alt=""
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center gap-2">
            <Camera size={22} className="text-white" />
            <span className="text-white font-medium">{t.create.addPhoto}</span>
          </div>
        </button>
      ) : (
        /* Empty state */
        <button
          type="button"
          onClick={triggerFilePicker}
          className="w-full h-full flex flex-col items-center justify-center gap-2 text-ink-muted hover:text-ink-light transition-colors"
        >
          <Upload size={24} />
          <span className="font-medium">{t.create.addPhoto}</span>
        </button>
      )}
    </div>
  )
}
