
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ImageFrame from '@/components/ui/ImageFrame'
import { ease } from '@/lib/motion'

/** Labelled views grid + full-screen lightbox with keyboard and swipe support. */
export default function Gallery({
  images,
  labels = [],
  name,
}: {
  images: string[]
  labels?: string[]
  name: string
}) {
  const safeImages = useMemo(
    () =>
      Array.isArray(images)
        ? images.filter(
            (src): src is string =>
              typeof src === 'string' && src.trim().length > 0
          )
        : [],
    [images]
  )

  const safeLabels = Array.isArray(labels) ? labels : []
  const [open, setOpen] = useState<number | null>(null)

  const step = useCallback(
    (direction: number) => {
      if (safeImages.length < 2) return

      setOpen(current =>
        current === null
          ? current
          : (current + direction + safeImages.length) % safeImages.length
      )
    },
    [safeImages.length]
  )

  useEffect(() => {
    if (open === null) return

    if (open >= safeImages.length) {
      setOpen(null)
      return
    }

    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null)
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', key)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', key)
    }
  }, [open, step, safeImages.length])

  if (safeImages.length === 0) {
    return (
      <div className="aspect-[4/3] overflow-hidden">
        <ImageFrame src="" alt={name} className="h-full w-full" />
      </div>
    )
  }

  return (
    <>
      <div
        className={`grid gap-4 ${
          safeImages.length === 2
            ? 'md:grid-cols-2'
            : 'md:auto-rows-[minmax(210px,26vw)] md:grid-cols-3'
        }`}
      >
        {safeImages.map((src, index) => (
          <motion.button
            key={`${src}-${index}`}
            type="button"
            onClick={() => setOpen(index)}
            aria-label={`Open ${safeLabels[index] ?? `photo ${index + 1}`}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.9,
              ease,
              delay: index * 0.1,
            }}
            className={`group relative aspect-[4/3] overflow-hidden text-left ${
              safeImages.length > 2 && index === 0
                ? 'md:col-span-2 md:row-span-2 md:aspect-auto'
                : safeImages.length > 2
                  ? 'md:aspect-auto'
                  : ''
            }`}
          >
            <div className="h-full w-full transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]">
              <ImageFrame
                src={src}
                alt={
                  safeLabels[index]
                    ? `${name}: ${safeLabels[index]}`
                    : name
                }
                className="h-full w-full"
              />
            </div>

            {safeLabels[index] && (
              <span className="absolute bottom-4 left-5 right-5 text-[10px] uppercase tracking-[0.24em] text-white drop-shadow">
                {safeLabels[index]}
              </span>
            )}

            <span className="absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-teal" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && safeImages[open] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[90] bg-ink/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={open}
                src={safeImages[open]}
                alt={
                  safeLabels[open]
                    ? `${name}: ${safeLabels[open]}`
                    : name
                }
                className="absolute inset-0 h-full w-full object-contain p-4 md:p-16"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1,
                  ease: [0.4, 0, 0.2, 1],
                }}
                drag="x"
                dragSnapToOrigin
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 60) {
                    step(info.offset.x < 0 ? 1 : -1)
                  }
                }}
              />
            </AnimatePresence>

            <p className="pointer-events-none absolute left-6 top-6 text-[11px] uppercase tracking-[0.24em] text-platinum">
              {safeLabels[open] ? `${safeLabels[open]} / ` : ''}
              {open + 1} of {safeImages.length}
            </p>

            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute right-6 top-5 px-2 py-2 text-[11px] uppercase tracking-[0.24em] text-white hover:text-platinum"
            >
              Close
            </button>

            {safeImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute bottom-8 left-6 px-3 py-3 text-[11px] uppercase tracking-[0.24em] text-white hover:text-platinum md:bottom-auto md:top-1/2"
                >
                  Prev
                </button>

                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute bottom-8 right-6 px-3 py-3 text-[11px] uppercase tracking-[0.24em] text-white hover:text-platinum md:bottom-auto md:top-1/2"
                >
                  Next
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
