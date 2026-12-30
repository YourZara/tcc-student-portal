import { showDialog } from '../../lib/dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface ImageLightboxProps {
  images: string[]
  title: string
  initialIndex: number
  onClose: () => void
}

export function ImageLightbox({ images, title, initialIndex, onClose }: ImageLightboxProps) {
  const [index, setIndex] = useState(initialIndex)
  const hasMultiple = images.length > 1

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!hasMultiple) return
      if (event.key === 'ArrowLeft') {
        setIndex((current) => (current - 1 + images.length) % images.length)
      }
      if (event.key === 'ArrowRight') {
        setIndex((current) => (current + 1) % images.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [hasMultiple, images.length, onClose])

  if (images.length === 0) return null

  return (
    <dialog ref={showDialog} onCancel={onClose}
      className="m-0 h-dvh max-h-none w-full max-w-none text-inherit fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photo ${index + 1} of ${images.length}`}
      onClick={onClose}
    >
      <div
        className="flex w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[var(--color-surface)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] px-4 py-3">
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold text-[var(--color-text)]">{title}</h2>
            <p className="text-xs text-[var(--color-text-muted)]">
              Photo {index + 1} of {images.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text)]"
            aria-label="Close photo viewer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex items-center justify-center bg-black p-2 sm:p-4">
          <img
            src={images[index]}
            alt={`${title} photo ${index + 1}`}
            className="max-h-[78dvh] max-w-full rounded-xl object-contain"
          />
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => setIndex((current) => (current - 1 + images.length) % images.length)}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/85 sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((current) => (current + 1) % images.length)}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/85 sm:right-4"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}
