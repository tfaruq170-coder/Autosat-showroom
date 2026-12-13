import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Button from '@/components/ui/Button'
import { SlideControls, SlideLayer, useSlideshow } from './HeroSlides'
import { ease, stagger } from '@/lib/motion'
const headline = ['Automobiles', 'of quiet', 'distinction.']
const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } }
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const show = useSlideshow()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const swipe = (_: unknown, i: { offset: { x: number; y: number } }) => {
    if (Math.abs(i.offset.x) > 60 && Math.abs(i.offset.x) > Math.abs(i.offset.y)) show.go(show.index + (i.offset.x < 0 ? 1 : -1))
  }
  return (
    <motion.section ref={ref} onPanEnd={swipe} style={{ touchAction: 'pan-y' }} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-obsidian">
      {/* Photography: top half on phones and tablets, right-hand 74% on desktop, fading into the navy */}
      <motion.div style={{ y }} className="absolute inset-x-0 top-0 h-[54svh] [mask-image:linear-gradient(to_bottom,#000_62%,transparent)] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[74%] lg:[mask-image:linear-gradient(to_right,transparent,#000_38%)]">
        <motion.div className="h-full" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.6, ease }}>
          <SlideLayer index={show.index} reduce={show.reduce} />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-transparent via-25% to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian from-[2%] via-obsidian/55 via-[32%] to-transparent to-[62%]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-transparent via-[58%]" />
      <SlideControls {...show} />
      <motion.div style={{ opacity: fade }} className="container-x pointer-events-none relative z-[2] flex h-full flex-col justify-end pb-12 pt-28 lg:pb-28">
        <motion.div variants={stagger} initial="hidden" animate="show" className="pointer-events-auto">
          <motion.p variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1 } } }} className="eyebrow mb-8 flex items-center gap-5">
            <span className="h-px w-12 bg-teal" /> Satisfying automobile desire
          </motion.p>
          <h1 className="display text-[clamp(2.4rem,11.5vw,3.3rem)] min-[701px]:text-[clamp(2.4rem,8vw,5rem)] lg:text-[clamp(2.6rem,min(6vw,10.5vh),6rem)]">
            {headline.map(line => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span className="block" variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 1.2, ease } } }}>{line}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-md text-base leading-relaxed text-platinum/75 [@media(max-width:700px)_and_(max-height:700px)]:hidden lg:mt-8">
            A considered selection of exceptional cars and SUVs, presented with clarity and sold with integrity.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 lg:mt-10"><Button to="/inventory" variant="solid">Explore Inventory</Button></motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
