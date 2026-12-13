import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ImageFrame from '@/components/ui/ImageFrame'
import { ease } from '@/lib/motion'

/** Labelled views grid + full-screen lightbox with slow dissolves, keyboard and swipe support. */
export default function Gallery({ images, labels = [], name }: { images: string[]; labels?: string[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const step = useCallback((d: number) => setOpen(i => (i === null ? i : (i + d + images.length) % images.length)), [images.length])
  useEffect(() => {
    if (open === null) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    document.body.style.overflow = 'hidden'; window.addEventListener('keydown', key)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', key) }
  }, [open, step])
  return (
    <>
      <div className={`grid gap-4 ${images.length === 2 ? 'md:grid-cols-2' : 'md:auto-rows-[minmax(210px,26vw)] md:grid-cols-3'}`}>
        {images.map((src, i) => (
          <motion.button key={src} onClick={() => setOpen(i)} aria-label={`Open ${labels[i] ?? `photo ${i + 1}`}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, ease, delay: i * 0.1 }}
            className={`group relative aspect-[4/3] overflow-hidden text-left ${images.length > 2 && i === 0 ? 'md:col-span-2 md:row-span-2 md:aspect-auto' : images.length > 2 ? 'md:aspect-auto' : ''}`}>
            <div className="h-full w-full transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"><ImageFrame src={src} alt={labels[i] ? `${name}: ${labels[i]}` : name} className="h-full w-full" /></div>
            {labels[i] && <span className="absolute bottom-4 left-5 right-5 text-[10px] uppercase tracking-[0.24em] text-white drop-shadow">{labels[i]}</span>}
            <span className="absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-teal" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[90] bg-ink/95"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <AnimatePresence initial={false}>
              <motion.img key={open} src={images[open]} alt={labels[open] ? `${name}: ${labels[open]}` : name} className="absolute inset-0 h-full w-full object-contain p-4 md:p-16"
                initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
                drag="x" dragSnapToOrigin onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 60) step(i.offset.x < 0 ? 1 : -1) }} />
            </AnimatePresence>
            <p className="pointer-events-none absolute left-6 top-6 text-[11px] uppercase tracking-[0.24em] text-platinum">{labels[open] ? `${labels[open]}  /  ` : ''}{open + 1} of {images.length}</p>
            <button onClick={() => setOpen(null)} className="absolute right-6 top-5 px-2 py-2 text-[11px] uppercase tracking-[0.24em] text-white hover:text-platinum">Close</button>
            {images.length > 1 && <>
              <button onClick={() => step(-1)} aria-label="Previous photo" className="absolute bottom-8 left-6 px-3 py-3 text-[11px] uppercase tracking-[0.24em] text-white hover:text-platinum md:bottom-auto md:top-1/2">Prev</button>
              <button onClick={() => step(1)} aria-label="Next photo" className="absolute bottom-8 right-6 px-3 py-3 text-[11px] uppercase tracking-[0.24em] text-white hover:text-platinum md:bottom-auto md:top-1/2">Next</button>
            </>}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
