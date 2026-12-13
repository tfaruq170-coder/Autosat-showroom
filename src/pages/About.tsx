import { motion, AnimatePresence } from 'framer-motion'
import Reveal from '@/components/ui/Reveal'
import ImageFrame from '@/components/ui/ImageFrame'
import Button from '@/components/ui/Button'
import { useEffect, useState } from 'react'

const services = [
  { number: '01', title: 'Vehicle sales', text: 'Explore brand-new, foreign-used and Nigerian-used vehicles across a range of makes and models.' },
  { number: '02', title: 'Vehicle sourcing', text: 'Looking for something specific? Autosat helps customers source vehicles that match their needs.' },
  { number: '03', title: 'Importation', text: 'Vehicle importation support for customers seeking options beyond the local market.' },
  { number: '04', title: 'Nationwide delivery', text: 'Our service extends beyond Lagos, with vehicle delivery available to customers across Nigeria.' },
]
const brandLogos = [
  { name: 'Lexus', src: '/images/brands/Lexus.jpg' },
  { name: 'Mazda', src: '/images/brands/Mazda.jpg' },
  { name: 'Mercedes-Benz', src: '/images/brands/Mercedes.jpg' },
  { name: 'Toyota', src: '/images/brands/Toyota.jpg' },
]

export default function About() {
  const [activeBrand, setActiveBrand] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBrand((current) => (current + 1) % brandLogos.length)
    }, 3500)

    return () => clearInterval(interval)
  }, [])

  return (
    <main className="overflow-hidden bg-obsidian">
      <section className="relative flex min-h-[88svh] items-end overflow-hidden pb-16 pt-36 md:min-h-[94svh] md:pb-24">

        <div className="absolute inset-0 bg-obsidian">
          <div className="absolute inset-0 flex items-center justify-end overflow-hidden pr-8 md:pr-24">
            <AnimatePresence mode="wait">
              <motion.img
                key={brandLogos[activeBrand].name}
                src={brandLogos[activeBrand].src}
                alt={brandLogos[activeBrand].name}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 0.45, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.05, y: -20 }}
                transition={{ duration: 1.2 }}
                className="h-[450px] w-[450px] max-w-[90vw] object-contain opacity-100 md:h-[650px] md:w-[650px]"
              />
            </AnimatePresence>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/65 to-obsidian/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/25" />
        </div>

        <div className="container-x relative z-10 w-full">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="max-w-5xl">
            <p className="eyebrow mb-7 flex items-center gap-4"><span className="h-px w-10 bg-ember" /> Get to know Autosat</p>
            <h1 className="display max-w-5xl text-[clamp(2.5rem,12vw,3.75rem)] leading-[0.95] md:text-8xl lg:text-[7.5rem]">Satisfying <span className="text-platinum/75">Automobile</span> <span className="text-ember">Desires.</span></h1>
            <p className="mt-8 max-w-xl text-sm leading-7 text-white/65 md:text-base md:leading-8">A growing automotive dealership in Ikeja, Lagos, connecting people with vehicles that fit their needs and ambitions.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="/inventory" variant="solid">Explore vehicles</Button>
              <a href="#our-story" className="group inline-flex items-center gap-4 border border-white/30 px-8 py-4 text-[11px] uppercase tracking-wider2 text-white transition hover:border-teal">Discover our story <span className="h-px w-8 bg-current transition-all group-hover:w-12" /></a>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 right-8 hidden items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/40 md:flex"><span className="h-px w-12 bg-ember" /> Ikeja, Lagos, Nigeria</div>
      </section>

      <section id="our-story" className="container-x grid gap-14 py-24 md:grid-cols-[5fr_7fr] md:items-center md:gap-x-12 md:py-36 lg:gap-x-20">
        <div>
          <Reveal><p className="eyebrow mb-6">01 / Our story</p><h2 className="display text-5xl md:text-7xl">More than a place to find a car.</h2></Reveal>
          <Reveal delay={0.12}><p className="mt-8 text-sm leading-8 text-white/60 md:text-base">Autosat is a growing automotive dealership based in Ikeja, Lagos, Nigeria. We offer brand-new, foreign-used and Nigerian-used vehicles, alongside vehicle sourcing, procurement and importation services.</p><p className="mt-5 text-sm leading-8 text-white/60 md:text-base">Whether customers are exploring available vehicles or looking for something specific, our aim is to make the process clearer, more convenient and centred on what matters to them. With delivery extending beyond Lagos, Autosat serves customers across Nigeria.</p></Reveal>
        </div>
        <div className="relative">
          <Reveal><ImageFrame src="/images/hero/04-toyota-camry.jpg" alt="Automobile from the Autosat collection" className="aspect-[4/3] w-full" zoomOnHover /><div className="absolute -bottom-6 -left-5 hidden border border-white/15 bg-obsidian px-7 py-6 md:block"><span className="eyebrow">AUTOSAT</span><p className="mt-2 font-serif text-2xl">Driven by your desires.</p></div></Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-[#0B1422] py-24 md:py-32">
        <div className="container-x">
          <Reveal><div className="mb-16 max-w-2xl"><p className="eyebrow mb-6">02 / What we do</p><h2 className="display text-5xl md:text-7xl">The right vehicle. A clearer journey.</h2><p className="mt-6 max-w-xl text-sm leading-7 text-white/55">From choosing from our available vehicles to sourcing a specific model, Autosat offers automotive services designed around customer needs.</p></div></Reveal>
          <div className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => <Reveal key={service.number} delay={i * 0.07}><article className="group flex min-h-[260px] flex-col border-b border-r border-line p-7 transition-colors duration-500 hover:bg-white/[0.035] md:p-8"><span className="font-serif text-3xl text-ember/80">{service.number}</span><h3 className="mt-12 font-serif text-2xl">{service.title}</h3><p className="mt-4 text-sm leading-7 text-white/50">{service.text}</p><span className="mt-auto block h-px w-8 bg-teal pt-0 transition-all duration-500 group-hover:w-16" /></article></Reveal>)}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-16 py-24 md:grid-cols-2 md:gap-24 md:py-36">
        <Reveal><div><p className="eyebrow mb-6">03 / Our mission</p><h2 className="display text-5xl md:text-6xl">Making quality automobiles more accessible.</h2><p className="mt-8 max-w-lg text-sm leading-8 text-white/60">To provide accessible and reliable automotive solutions through quality vehicle sales, sourcing and importation services while delivering an excellent customer experience.</p></div></Reveal>
        <Reveal delay={0.12}><div className="border-l border-ember/70 pl-8 md:mt-24 md:pl-12"><p className="eyebrow mb-6">04 / Our vision</p><h2 className="display text-5xl md:text-6xl">A trusted name in automotive solutions.</h2><p className="mt-8 max-w-lg text-sm leading-8 text-white/60">To become a recognised and trusted automotive dealership brand, expanding across Nigeria and beyond through innovation, quality service and customer satisfaction.</p></div></Reveal>
      </section>


      <section className="relative isolate overflow-hidden border-y border-line py-28 md:py-40">
        {/* Background image */}
        

        {/* Dark overlay */}
        <div className="absolute inset-0 -z-10 bg-obsidian/85" />

        <div className="container-x">
          <div className="grid gap-12 md:grid-cols-[7fr_4fr] md:items-center md:gap-x-14 lg:gap-x-24">

            {/* Main heading */}
            <Reveal>
              <p className="eyebrow mb-7 flex items-center gap-4">
                <span className="h-px w-10 bg-ember" />
                The Autosat approach
              </p>

              <h2 className="display max-w-3xl text-5xl leading-tight md:text-7xl lg:text-8xl">
                Your needs drive{" "}
                <span className="text-ember">what we do.</span>
              </h2>
            </Reveal>

            {/* Supporting text */}
            <Reveal delay={0.15}>
              <div className="border-l border-teal/70 pl-7 md:pl-9">
                <p className="text-sm leading-8 text-white/65 md:text-base">
                  We believe finding a vehicle should feel straightforward.
                  That means giving customers room to explore their options,
                  ask questions and get support with sourcing when the right
                  vehicle is not immediately available.
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <span className="h-px w-10 bg-ember" />
                  <span className="text-[10px] uppercase tracking-[0.28em] text-titanium">
                    Driven by your desires
                  </span>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>


      <section className="container-x py-24 text-center md:py-36">
        <Reveal><p className="eyebrow mb-6">Start your journey</p><h2 className="display mx-auto max-w-4xl text-5xl md:text-7xl">Your next automobile awaits.</h2><p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/55">Explore our available vehicles or get in touch with the Autosat team to discuss what you are looking for.</p><div className="mt-10 flex flex-wrap justify-center gap-4"><Button to="/inventory" variant="solid">Explore vehicles</Button><Button to="/contact">Contact Autosat</Button></div></Reveal>
      </section>
    </main>
  )
}
