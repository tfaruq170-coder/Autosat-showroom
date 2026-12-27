
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Vehicle } from '@/types/vehicle'
import ImageFrame from '@/components/ui/ImageFrame'
import { formatKm, formatNgn } from '@/lib/format'
import { rise } from '@/lib/motion'

export default function VehicleCard({
  v,
  className = '',
  aspect = 'aspect-[4/3]',
}: {
  v: Vehicle
  className?: string
  aspect?: string
}) {
  const images = Array.isArray(v.images) ? v.images : []
  const mainImage = images.find(
    (src): src is string =>
      typeof src === 'string' && src.trim().length > 0
  ) ?? ''

  return (
    <motion.article variants={rise} className={`group ${className}`}>
      <Link to={`/inventory/${v.slug}`} className="block">
        <div className="relative overflow-hidden">
          <ImageFrame
            src={mainImage}
            alt={`${v.year} ${v.brand} ${v.model}`}
            label={`${v.brand} ${v.model}`}
            objectPosition={v.focus}
            zoomOnHover
            className={aspect}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-30" />

          <span className="absolute left-5 top-5 border border-white/25 bg-obsidian/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur">
            {v.bodyType}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="min-w-0 flex-[1_1_12rem] [overflow-wrap:anywhere]">
            <p className="eyebrow">{v.brand}</p>

            <h3 className="mt-2 font-serif text-3xl font-light transition-colors duration-500 group-hover:text-white">
              {v.model}
            </h3>

            <p className="mt-2 text-xs tracking-wide text-white/45">
              {v.year} &nbsp;/&nbsp; {formatKm(v.mileageKm)} &nbsp;/&nbsp; {v.transmission} &nbsp;/&nbsp; {v.fuelType}
            </p>
          </div>

          <p className="max-w-full shrink-0 text-sm text-white/80 [overflow-wrap:anywhere]">
            {formatNgn(v.priceNgn)}
          </p>
        </div>

        <span className="mt-6 block h-px origin-left scale-x-0 bg-teal transition-transform duration-700 ease-out group-hover:scale-x-100 [@media(hover:none)]:scale-x-100" />
      </Link>
    </motion.article>
  )
}
