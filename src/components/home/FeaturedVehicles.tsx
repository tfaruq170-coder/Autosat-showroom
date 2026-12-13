import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import VehicleCard from '@/components/vehicles/VehicleCard'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import { getFeaturedVehicles } from '@/data/api'
import type { Vehicle } from '@/types/vehicle'
import { stagger } from '@/lib/motion'
export default function FeaturedVehicles() {
  const [items, setItems] = useState<Vehicle[]>([])
  useEffect(() => { getFeaturedVehicles().then(setItems) }, [])
  return (
    <section className="bg-obsidian py-32 md:py-44">
      <div className="container-x">
        <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal><p className="eyebrow mb-5">Featured</p><h2 className="display text-5xl md:text-7xl">Selected for<br />the collection</h2></Reveal>
          <Reveal delay={0.1}><Button to="/inventory">View all vehicles</Button></Reveal>
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} className="grid gap-x-10 gap-y-20 md:grid-cols-12">
          {items.map((v, i) => (
            <VehicleCard key={v.id} v={v} aspect={i % 4 === 0 || i % 4 === 3 ? 'aspect-[16/11]' : 'aspect-[4/3]'}
              className={i % 4 === 0 ? 'md:col-span-7' : i % 4 === 1 ? 'md:col-span-5 md:mt-28' : i % 4 === 2 ? 'md:col-span-5' : 'md:col-span-7 md:mt-28'} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
