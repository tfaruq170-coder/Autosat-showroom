import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { useNavigationType, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import InventoryCard from '@/components/vehicles/InventoryCard'
import InventoryFilters, { type Filters } from '@/components/vehicles/InventoryFilters'
import ImageFrame from '@/components/ui/ImageFrame'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import { getVehicles } from '@/data/api'
import type { Vehicle } from '@/types/vehicle'
import { whatsappLink } from '@/lib/whatsapp'
import { recalledInventoryScroll, trackInventoryScroll } from '@/lib/scrollMemory'

const sorters: Record<Filters['sort'], (a: Vehicle, b: Vehicle) => number> = {
  newest: (a, b) => b.year - a.year, 'price-asc': (a, b) => a.priceNgn - b.priceNgn, 'price-desc': (a, b) => b.priceNgn - a.priceNgn,
}
export default function Inventory() {
  const [all, setAll] = useState<Vehicle[]>([])
  // Filters live in the URL (?type=SUV&brand=Lexus&sort=price-asc) so Back, refresh and shared links keep them.
  const [params, setParams] = useSearchParams()
  const filters: Filters = { body: (params.get('type') as Filters['body']) || 'All', brand: params.get('brand') || 'All', sort: (params.get('sort') as Filters['sort']) || 'newest' }
  const setFilters = (f: Filters) => {
    const next = new URLSearchParams()
    if (f.body !== 'All') next.set('type', f.body); if (f.brand !== 'All') next.set('brand', f.brand); if (f.sort !== 'newest') next.set('sort', f.sort)
    setParams(next, { replace: true })
  }
  const returning = useNavigationType() === 'POP' // came back with the browser/Back button
  useEffect(() => { getVehicles().then(setAll); return trackInventoryScroll() }, [])
  useLayoutEffect(() => { if (returning && all.length) window.scrollTo(0, recalledInventoryScroll()) }, [returning, all.length])
  const brands = useMemo(() => ['All', ...Array.from(new Set(all.map(v => v.brand))).sort()], [all])
  const list = useMemo(() => all.filter(v => (filters.body === 'All' || v.bodyType === filters.body) && (filters.brand === 'All' || v.brand === filters.brand)).sort(sorters[filters.sort]), [all, filters])
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 700], [0, 90])
  return (
    <main className="overflow-hidden bg-obsidian">
      {/* Hero: same structure and text colours as the About page */}
      <section className="relative flex min-h-[78svh] items-end overflow-hidden pb-16 pt-36 md:min-h-[88svh] md:pb-24">
        <div className="absolute inset-0 bg-obsidian">
          <motion.div style={{ y: bgY }} className="absolute -inset-y-[8%] right-0 w-full md:w-[70%] md:[mask-image:linear-gradient(to_right,transparent,#000_35%)]">
            <ImageFrame src="/images/hero/01-lexus-rx.jpg" alt="Silver Lexus RX on a mountain road" objectPosition="60% 40%" className="h-full w-full opacity-60" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/65 to-obsidian/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/25" />
        </div>
        <div className="container-x relative z-10 w-full">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="max-w-5xl">
            <p className="eyebrow mb-7 flex items-center gap-4"><span className="h-px w-10 bg-ember" /> Browse the collection</p>
            <h1 className="display max-w-5xl text-[clamp(2.75rem,12vw,4rem)] leading-[0.95] md:text-8xl lg:text-[7.5rem]">The <span className="text-platinum/75">Autosat</span> <span className="text-ember">Collection.</span></h1>
            <p className="mt-8 max-w-xl text-sm leading-7 text-white/65 md:text-base md:leading-8">Cars and SUVs chosen for condition and presence. Select a vehicle to see it in detail.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#vehicles" className="group inline-flex items-center gap-4 bg-ember px-8 py-4 text-[11px] uppercase tracking-wider2 text-obsidian transition hover:brightness-110">Browse vehicles <span className="h-px w-8 bg-current transition-all group-hover:w-12" /></a>
              <Button href={whatsappLink()}>Chat on WhatsApp</Button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 right-8 hidden items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/40 md:flex"><span className="h-px w-12 bg-ember" /> Delivery across Nigeria</div>
      </section>

      <section className="container-x grid gap-10 py-24 md:grid-cols-[7fr_4fr] md:items-end md:gap-x-14 md:py-32 lg:gap-x-24">
        <Reveal>
          <p className="eyebrow mb-6">01 / Available vehicles</p>
          <h2 className="display text-5xl md:text-7xl">Choose by <span className="text-platinum/75">body type,</span> <span className="text-ember">brand or price.</span></h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="border-l border-teal/70 pl-7 md:pl-9">
            <p className="text-sm leading-8 text-white/60 md:text-base">Every listing shows its year, mileage, transmission, fuel type and price. Select a vehicle to see its full details and photographs.</p>
            <div className="mt-8 flex items-center gap-3"><span className="h-px w-10 bg-ember" /><span className="text-[10px] uppercase tracking-[0.28em] text-titanium">Showing {list.length} {list.length === 1 ? 'vehicle' : 'vehicles'}</span></div>
          </div>
        </Reveal>
      </section>

      <div id="vehicles" className="scroll-mt-16 border-t border-line bg-[#0B1422]">
        <InventoryFilters filters={filters} brands={brands} count={list.length} onChange={setFilters} />
        <section className="container-x py-16 md:py-24">
          <motion.div layout className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">{list.map((v, i) => <InventoryCard key={v.id} v={v} index={i} instant={returning} />)}</AnimatePresence>
          </motion.div>
          {list.length === 0 && <p className="py-24 text-center text-sm leading-7 text-white/50">No vehicles match these filters.</p>}
        </section>
      </div>

      <section className="container-x border-t border-line py-24 text-center md:py-36">
        <Reveal>
          <p className="eyebrow mb-6">Looking for something specific?</p>
          <h2 className="display mx-auto max-w-4xl text-balance text-5xl md:text-7xl">Tell us the vehicle <span className="text-ember">you have in mind.</span></h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/55">Autosat helps customers source vehicles that match their needs. Message the team directly on WhatsApp, or get in touch.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4"><Button href={whatsappLink()} variant="solid">Chat on WhatsApp</Button><Button to="/contact">Contact Autosat</Button></div>
        </Reveal>
      </section>
    </main>
  )
}
