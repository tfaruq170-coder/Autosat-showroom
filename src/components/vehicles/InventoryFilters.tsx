import { motion } from 'framer-motion'
export type Body = 'All' | 'Car' | 'SUV'
export type Sort = 'newest' | 'price-asc' | 'price-desc'
export interface Filters { body: Body; brand: string; sort: Sort }
const tabs: { value: Body; label: string }[] = [{ value: 'All', label: 'All vehicles' }, { value: 'Car', label: 'Cars' }, { value: 'SUV', label: 'SUVs' }]
const select = 'max-w-[10rem] truncate appearance-none border-b border-line bg-transparent py-3 pr-6 text-[11px] uppercase tracking-[0.2em] text-white/65 outline-none transition-colors hover:border-teal focus:border-teal [&>option]:bg-obsidian'

export default function InventoryFilters({ filters, brands, count, onChange }: { filters: Filters; brands: string[]; count: number; onChange: (f: Filters) => void }) {
  return (
    <div className="sticky top-[60px] z-30 border-y border-line bg-[#0B1422]/90 backdrop-blur-xl">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
        <div role="tablist" className="flex gap-8">
          {tabs.map(t => (
            <button key={t.value} role="tab" aria-selected={filters.body === t.value} onClick={() => onChange({ ...filters, body: t.value })}
              className={`relative py-5 text-[11px] uppercase tracking-wider2 transition-colors ${filters.body === t.value ? 'text-white' : 'text-titanium hover:text-white'}`}>
              {t.label}
              {filters.body === t.value && <motion.span layoutId="body-tab" className="absolute inset-x-0 bottom-0 h-px bg-teal" transition={{ type: 'spring', stiffness: 380, damping: 36 }} />}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-1 pb-3 md:pb-0">
          <select aria-label="Brand" value={filters.brand} onChange={e => onChange({ ...filters, brand: e.target.value })} className={select}>
            {brands.map(b => <option key={b} value={b}>{b === 'All' ? 'All brands' : b}</option>)}
          </select>
          <select aria-label="Sort" value={filters.sort} onChange={e => onChange({ ...filters, sort: e.target.value as Sort })} className={select}>
            <option value="newest">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
          </select>
          <motion.span key={count} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="hidden text-[10px] uppercase tracking-[0.28em] text-titanium lg:block">{count} {count === 1 ? 'vehicle' : 'vehicles'}</motion.span>
        </div>
      </div>
    </div>
  )
}
