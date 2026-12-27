
import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { Vehicle } from '@/types/vehicle'
import ImageFrame from '@/components/ui/ImageFrame'
import { formatKm, formatNgn } from '@/lib/format'
import { ease, cinematic } from '@/lib/motion'

/** Inventory card with protected image handling and existing animations. */
export default function InventoryCard({
  v,
  index,
  instant = false,
}: {
  v: Vehicle
  index: number
  instant?: boolean
}) {
  const imgRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  // Protect against null, malformed or empty image data.
  const images = Array.isArray(v.images) ? v.images : []
  const mainImage = images.find(
    (src): src is string => typeof src === 'string' && src.trim().length > 0
  ) ?? ''

  const light = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <motion.article
      layout="position"
      className="group"
      initial={instant ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.9, ease, delay: (index % 3) * 0.09 }}
    >
      <Link
        to={`/inventory/${v.slug}`}
        state={{ background: location }}
        className="block"
      >
        <motion.div
          layoutId={`vehicle-image-${v.id}`}
          ref={imgRef}
          onMouseMove={light}
          className="relative aspect-[4/3] overflow-hidden bg-midnight"
          initial={instant ? false : { clipPath: 'inset(100% 0 0 0)' }}
          whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{
            duration: 1.2,
            ease,
            delay: (index % 3) * 0.09 + 0.1,
            layout: { duration: 1.1, ease: cinematic },
          }}
        >
          <motion.div style={{ y }} className="absolute inset-y-[-9%] inset-x-0">
            <div className="h-full w-full scale-[1.04] transition-transform duration-[1100ms] ease-out group-hover:scale-[1.12]">
              <ImageFrame
                src={mainImage}
                alt={`${v.year} ${v.brand} ${v.model}`}
                label={`${v.brand} ${v.model}`}
                objectPosition={v.focus}
                className="h-full w-full"
              />
            </div>
          </motion.div>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-40"
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [background:radial-gradient(320px_circle_at_var(--x,50%)_var(--y,50%),rgba(193,203,216,0.2),transparent_62%)] group-hover:opacity-100"
          />

          <span className="absolute left-5 top-5 border border-white/25 bg-obsidian/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur">
            {v.bodyType}
          </span>
        </motion.div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="min-w-0 flex-[1_1_12rem] [overflow-wrap:anywhere]">
            <p className="eyebrow">
              <span className="mr-3 font-serif text-lg normal-case tracking-normal text-ember/80">
                {String(index + 1).padStart(2, '0')}
              </span>
              {v.brand}
            </p>

            <h3 className="mt-2 font-serif text-3xl font-light transition-colors duration-500 group-hover:text-white">
              <motion.span
                layoutId={`vehicle-title-${v.id}`}
                transition={{ layout: { duration: 1.1, ease: cinematic } }}
                className="inline-block"
              >
                {v.model}
              </motion.span>
            </h3>

            <p className="mt-2 text-xs leading-6 tracking-wide text-white/50">
              {v.year} / {formatKm(v.mileageKm)} / {v.transmission} / {v.fuelType}
            </p>
          </div>

          <p className="max-w-full shrink-0 font-serif text-2xl text-ember/80 [overflow-wrap:anywhere]">
            {formatNgn(v.priceNgn)}
          </p>
        </div>

        <span className="mt-6 block h-px w-8 bg-teal transition-all duration-500 group-hover:w-16 [@media(hover:none)]:w-16" />
      </Link>
    </motion.article>
  )
}
