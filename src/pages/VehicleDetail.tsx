
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import type { Vehicle } from '@/types/vehicle'
import { getVehicleBySlug } from '@/data/api'
import ImageFrame from '@/components/ui/ImageFrame'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import Gallery from '@/components/vehicles/Gallery'
import Blueprint from '@/components/vehicles/Blueprint'
import { formatKm, formatNgn } from '@/lib/format'
import { whatsappLink } from '@/lib/whatsapp'
import { cinematic, ease, rise, stagger } from '@/lib/motion'

const HERO_SPECS = 5

function Price({ value, className }: { value: number; className?: string }) {
  const n = useMotionValue(0)
  const text = useTransform(n, v => formatNgn(Math.round(v)))

  useEffect(() => {
    const c = animate(n, value, { duration: 1.8, ease })
    return () => c.stop()
  }, [value, n])

  return <motion.span className={className}>{text}</motion.span>
}

const Rows = ({
  rows,
  className = '',
}: {
  rows: { label: string; value: string }[]
  className?: string
}) => (
  <dl className={className}>
    {rows.map(r => (
      <div key={r.label} className="flex justify-between gap-6 border-t border-line py-3 text-sm">
        <dt className="min-w-0 text-[11px] uppercase tracking-[0.24em] text-titanium [overflow-wrap:anywhere]">
          {r.label}
        </dt>
        <dd className="min-w-0 text-right text-white [overflow-wrap:anywhere]">
          {r.value}
        </dd>
      </div>
    ))}
  </dl>
)

/** Every section below renders only if this listing has the data for it. */
/** `overlay` = opened from the inventory as a layer above it. */
export default function VehicleDetail({
  slug: slugProp,
  overlay = false,
}: {
  slug?: string
  overlay?: boolean
}) {
  const params = useParams()
  const slug = slugProp ?? params.slug ?? ''
  const wrap = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const loc = useLocation()

  const back = () =>
    overlay || loc.key !== 'default'
      ? navigate(-1)
      : navigate('/inventory')

  const [v, setV] = useState<Vehicle | null | undefined>(undefined)
  const [stuck, setStuck] = useState(false)

  const { scrollY, scrollYProgress } = useScroll(
    overlay ? { container: wrap } : {}
  )

  useMotionValueEvent(scrollY, 'change', y =>
    setStuck(y > window.innerHeight * 0.7)
  )

  const heroY = useTransform(scrollYProgress, [0, 0.25], ['0%', '12%'])

  useEffect(() => {
    getVehicleBySlug(slug).then(setV)
  }, [slug])

  useEffect(() => {
    if (!overlay) return

    document.body.style.overflow = 'hidden'

    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"]')) {
        back()
      }
    }

    window.addEventListener('keydown', key)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', key)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overlay])

  const shell = (c: ReactNode) =>
    !overlay ? (
      c
    ) : (
      <motion.div
        className="fixed inset-0 z-[60]"
        initial={false}
        exit={{ opacity: 0.999, transition: { duration: 1.25 } }}
      >
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-obsidian"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.55 } }}
          transition={{ duration: 0.7 }}
        />
        <motion.div
          ref={wrap}
          layoutScroll
          layoutRoot
          className="absolute inset-0 overflow-y-auto overscroll-contain"
        >
          {c}
        </motion.div>
      </motion.div>
    )

  if (v === undefined) return shell(<div className="min-h-screen" />)

  if (v === null) {
    return shell(
      <section className="container-x flex min-h-[70svh] flex-col justify-center pt-32">
        <h1 className="display text-5xl">Vehicle not found</h1>
        <div className="mt-8">
          <Button onClick={() => navigate('/inventory')}>The collection</Button>
        </div>
      </section>
    )
  }

  const name = `${v.year} ${v.brand} ${v.model}${v.trim ? ' ' + v.trim : ''}`

  // Safely normalize images before using them anywhere on this page.
  const safeImages = Array.isArray(v.images)
    ? v.images.filter(
        (src): src is string =>
          typeof src === 'string' && src.trim().length > 0
      )
    : []

  const safeLabels = Array.isArray(v.imageLabels)
    ? v.imageLabels
    : []

  const safeSpecs = Array.isArray(v.specs) ? v.specs : []
  const safeHighlights = Array.isArray(v.highlights) ? v.highlights : []
  const safeWheels = Array.isArray(v.wheels) ? v.wheels : []

  const wa = whatsappLink(v)
  const specs = safeSpecs

  const facts: [string, string][] = [
    ['Year', String(v.year)],
    ['Mileage', formatKm(v.mileageKm)],
    ['Transmission', v.transmission],
    ['Fuel', v.fuelType],
  ]

  const showDims =
    !!v.dimensions?.verified &&
    Object.entries(v.dimensions).some(
      ([k, x]) => k !== 'verified' && !!x
    )

  const showGallery = safeImages.length > 1
  const land = 0.62

  return shell(
    <article>
      <section className="relative bg-obsidian lg:h-[100svh] lg:min-h-[620px] lg:overflow-hidden">
        <motion.div
          layoutId={`vehicle-image-${v.id}`}
          transition={{ layout: { duration: 1.1, ease: cinematic } }}
          className="relative h-[54svh] overflow-hidden lg:absolute lg:inset-0 lg:h-auto"
        >
          <motion.div style={{ y: heroY }} className="h-[112%] w-full">
            <ImageFrame
              src={safeImages[0] ?? ''}
              alt={name}
              label={`${v.brand} ${v.model}`}
              objectPosition={v.focus}
              className="h-full w-full"
            />
          </motion.div>
        </motion.div>

        <div
          aria-hidden
          className="absolute inset-x-0 top-0 z-[1] h-[54svh] bg-gradient-to-t from-obsidian via-transparent via-45% to-obsidian/60 lg:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/30 to-transparent max-lg:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent via-40% to-obsidian/50 max-lg:hidden"
        />

        <div className="container-x relative z-[2] flex flex-col justify-end pb-14 pt-8 lg:h-full lg:pb-20 lg:pt-32">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            transition={{ delayChildren: land, staggerChildren: 0.09 }}
            className="max-w-xl"
          >
            <motion.p
              variants={rise}
              className="eyebrow mb-5 flex items-center gap-5 [overflow-wrap:anywhere]"
            >
              <span className="h-px w-12 bg-teal" />
              {v.brand} / {v.bodyType}
            </motion.p>

            <h1 className="display text-[clamp(2.4rem,8vw,7rem)] [overflow-wrap:anywhere]">
              <motion.span
                layoutId={`vehicle-title-${v.id}`}
                transition={{ layout: { duration: 1.1, ease: cinematic } }}
                className="inline-block"
              >
                {v.model}
              </motion.span>
            </h1>

            {v.trim && (
              <motion.p
                variants={rise}
                className="mt-2 text-sm uppercase tracking-[0.4em] text-platinum [overflow-wrap:anywhere]"
              >
                {v.trim}
              </motion.p>
            )}

            <motion.p
              variants={rise}
              className="mt-5 text-sm text-titanium [overflow-wrap:anywhere]"
            >
              {v.year} &nbsp;/&nbsp; {formatKm(v.mileageKm)} &nbsp;/&nbsp;{' '}
              {v.transmission} &nbsp;/&nbsp; {v.fuelType}
            </motion.p>

            {v.description && (
              <motion.p
                variants={rise}
                className="mt-6 max-w-md text-platinum/80 [overflow-wrap:anywhere]"
              >
                {v.description}
              </motion.p>
            )}

            {specs.length > 0 && (
              <motion.div variants={rise} className="mt-8 max-w-sm">
                <Rows rows={specs.slice(0, HERO_SPECS)} />
              </motion.div>
            )}
          </motion.div>
        </div>

        {overlay && (
          <Link
            to="/"
            aria-label="AutoSat home"
            className="absolute left-6 top-5 z-[3] lg:left-20"
          >
            <img
              src="/images/logo-full.png"
              alt="AutoSat"
              className="h-12 w-auto"
            />
          </Link>
        )}

        <motion.button
          onClick={back}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: land, duration: 0.8 }}
          className="absolute left-6 top-24 z-[3] text-[11px] uppercase tracking-[0.24em] text-platinum transition-colors hover:text-white lg:left-20"
        >
          &larr; The Collection
        </motion.button>
      </section>

      <motion.div
        initial={false}
        animate={{ y: stuck ? 0 : '-120%', opacity: stuck ? 1 : 0 }}
        transition={{ duration: 0.6, ease }}
        className="fixed inset-x-0 top-[60px] z-40 border-b border-line bg-obsidian/90 backdrop-blur-xl max-lg:bottom-0 max-lg:top-auto max-lg:border-b-0 max-lg:border-t"
      >
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm">{name}</p>
            <p className="truncate text-sm text-platinum">
              {formatNgn(v.priceNgn)}
            </p>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 bg-ember px-5 py-3 text-[11px] uppercase tracking-wider2 text-obsidian transition hover:brightness-110"
          >
            Enquire
          </a>
        </div>
      </motion.div>

      <section className="bg-midnight py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[5fr_7fr] lg:items-end lg:gap-x-14">
          <Reveal>
            <p className="eyebrow mb-4">Price</p>
            <Price
              value={v.priceNgn}
              className="display block text-4xl [overflow-wrap:anywhere] sm:text-5xl md:text-7xl"
            />
            <div className="mt-10">
              <Button href={wa} variant="solid">
                Enquire on WhatsApp
              </Button>
            </div>
          </Reveal>

          <motion.dl
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 gap-px bg-line"
          >
            {facts.map(([k, val]) => (
              <motion.div
                key={k}
                variants={rise}
                className="min-w-0 bg-midnight py-6 pr-4 lg:px-8"
              >
                <dt className="text-[11px] uppercase tracking-[0.24em] text-titanium">
                  {k}
                </dt>
                <dd className="mt-2 font-serif text-xl font-light [overflow-wrap:anywhere] sm:text-2xl md:text-3xl">
                  {val}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </section>

      {specs.length > HERO_SPECS && (
        <section className="bg-obsidian py-20 md:py-28">
          <div className="container-x grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-x-14">
            <Reveal>
              <p className="eyebrow mb-4">Specifications</p>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={0.1}>
              <Rows rows={specs} />
            </Reveal>
          </div>
        </section>
      )}

      {showGallery && (
        <section className="bg-obsidian py-24 md:py-36">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow mb-4">Gallery</p>
              <h2 className="display mb-14 text-4xl md:text-6xl">
                See it closely
              </h2>
            </Reveal>
            <Gallery
              images={safeImages}
              labels={safeLabels}
              name={name}
            />
          </div>
        </section>
      )}

      {showDims && (
        <section className="bg-obsidian pb-24 md:pb-36">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow mb-4">Dimensions</p>
              <h2 className="display mb-14 text-4xl md:text-6xl">
                Proportion and stance
              </h2>
            </Reveal>
            <Blueprint dims={v.dimensions!} bodyType={v.bodyType} />
          </div>
        </section>
      )}

      {(safeHighlights.length || safeWheels.length) ? (
        <section className="bg-midnight py-24 md:py-32">
          <div className="container-x grid gap-16 lg:grid-cols-2">
            {!!safeHighlights.length && (
              <div>
                <Reveal>
                  <p className="eyebrow mb-8">Highlights</p>
                </Reveal>
                <motion.ul
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-80px' }}
                >
                  {safeHighlights.map(h => (
                    <motion.li
                      key={h}
                      variants={rise}
                      className="flex items-center gap-5 border-t border-line py-4 text-platinum [overflow-wrap:anywhere]"
                    >
                      <span className="h-px w-6 shrink-0 bg-teal" />
                      {h}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            )}

            {!!safeWheels.length && (
              <div>
                <Reveal>
                  <p className="eyebrow mb-8">Wheels &amp; tyres</p>
                </Reveal>
                <Reveal delay={0.1}>
                  <Rows rows={safeWheels} className="border-b border-line" />
                </Reveal>
              </div>
            )}
          </div>
        </section>
      ) : null}

      <section className="bg-obsidian py-28 text-center md:py-40 max-lg:pb-40">
        <div className="container-x">
          <Reveal>
            <h2 className="display mx-auto max-w-3xl text-4xl [overflow-wrap:anywhere] md:text-7xl">
              Interested in the {v.model}?
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Button href={wa} variant="solid">
                Enquire on WhatsApp
              </Button>
              <Button onClick={back}>Back to the collection</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  )
}
