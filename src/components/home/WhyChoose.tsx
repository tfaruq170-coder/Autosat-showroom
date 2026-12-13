import { motion } from 'framer-motion'
import Reveal from '@/components/ui/Reveal'
import { rise, stagger } from '@/lib/motion'
// Placeholder copy: confirm each claim with AutoSat before launch.
const pillars = [
  ['01', 'Curated selection', 'Every vehicle is chosen for condition, provenance and presence.'],
  ['02', 'Transparent pricing', 'Clear, seller-defined prices with the details that matter shown upfront.'],
  ['03', 'Direct conversation', 'Speak to the AutoSat team directly on WhatsApp, without friction.'],
  ['04', 'Considered service', 'A calm, attentive experience from first enquiry to handover.'],
]
export default function WhyChoose() {
  return (
    <section className="bg-obsidian py-32 md:py-44">
      <div className="container-x">
        <Reveal><p className="eyebrow mb-5">Why AutoSat</p><h2 className="display max-w-3xl text-5xl md:text-7xl">Built on trust, finished with care.</h2></Reveal>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} className="mt-24 grid border-t border-line md:grid-cols-4">
          {pillars.map(([n, t, d]) => (
            <motion.div key={n} variants={rise} className="group border-b border-line py-12 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <span className="font-serif text-2xl text-teal">{n}</span>
              <h3 className="mt-8 font-serif text-3xl font-light transition-colors duration-500 group-hover:text-white">{t}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/50">{d}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
