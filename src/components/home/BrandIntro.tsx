import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal from '@/components/ui/Reveal'
import ImageFrame from '@/components/ui/ImageFrame'
import Button from '@/components/ui/Button'
export default function BrandIntro() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <section ref={ref} className="bg-midnight py-32 md:py-44">
      <div className="container-x grid items-center gap-16 md:grid-cols-2 md:gap-14 lg:gap-24">
        <div className="relative h-[560px] overflow-hidden">
          <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0"><ImageFrame src="/images/hero/02-lexus-is-white.jpg" alt="White Lexus IS beside a marina" className="h-full w-full" zoomOnHover /></motion.div>
        </div>
        <div className="lg:pl-8">
          <Reveal><p className="eyebrow mb-6">The AutoSat standard</p></Reveal>
          <Reveal delay={0.1}><h2 className="display text-4xl md:text-6xl">Choosing a car should feel as refined as driving one.</h2></Reveal>
          <Reveal delay={0.2}><p className="mt-10 max-w-lg leading-relaxed text-white/60">AutoSat brings together vehicles of genuine quality and a buying experience built on transparency, attention to detail and respect for your time.</p></Reveal>
          <Reveal delay={0.3}><div className="mt-12"><Button to="/about">Our story</Button></div></Reveal>
        </div>
      </div>
    </section>
  )
}
