
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, MessageCircle, Phone, ArrowUpRight } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import {
  getDealershipSettings,
  DEFAULT_DEALERSHIP_SETTINGS,
  type DealershipSettings,
} from '@/data/api'
import { whatsappLink } from '@/lib/whatsapp'

export default function Contact() {
  const [settings, setSettings] = useState<DealershipSettings>(
    DEFAULT_DEALERSHIP_SETTINGS
  )

  useEffect(() => {
    getDealershipSettings()
      .then(setSettings)
      .catch(error => console.error('Could not load dealership settings:', error))
  }, [])

  const whatsapp = whatsappLink(
    undefined,
    settings.whatsapp_number || undefined
  )

  const phone = settings.phone_number
  const location = settings.location || 'Ikeja, Lagos, Nigeria'
  const businessName = settings.business_name || 'AutoSat'

  return (
    <main className="overflow-hidden bg-obsidian text-white">
      <section className="relative flex min-h-[70svh] items-end overflow-hidden pb-20 pt-40 md:min-h-[78svh] md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-obsidian to-[#101d2d]" />
        <div className="absolute -right-32 top-10 h-[450px] w-[450px] rounded-full bg-teal/20 blur-[140px]" />
        <div className="absolute -bottom-40 left-10 h-[400px] w-[400px] rounded-full bg-ember/10 blur-[130px]" />

        <div className="container-x relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-5xl"
          >
            <p className="eyebrow mb-7 flex items-center gap-4">
              <span className="h-px w-10 bg-ember" />
              Get in touch
            </p>

            <h1 className="display text-[clamp(2.25rem,10.5vw,3.75rem)] leading-[0.95] md:text-8xl lg:text-[7rem]">
              Every great journey
              <span className="block text-ember">starts with a conversation.</span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-8 text-platinum/65 md:text-base">
              Whether you have found your next vehicle or need help finding
              the right one, the {businessName} team is ready to hear from you.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={whatsapp} variant="solid">
                Chat with {businessName}
              </Button>
              <a
                href="#contact-details"
                className="inline-flex items-center gap-4 border border-platinum/30 px-8 py-4 text-[11px] uppercase tracking-wider2 text-white transition hover:border-teal hover:bg-teal/10"
              >
                Contact details
                <span className="h-px w-8 bg-current" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/40 md:flex">
          <span className="h-px w-12 bg-ember" />
          {location}
        </div>
      </section>

      <section id="contact-details" className="container-x py-24 md:py-36">
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <p className="eyebrow mb-6">01 / Reach {businessName}</p>
            <h2 className="display text-5xl md:text-7xl">
              Let's make your next move.
            </h2>
            <p className="mt-7 max-w-xl text-sm leading-8 text-white/55">
              Get in touch with us directly. We're happy to answer your
              questions about available vehicles and sourcing.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-px border border-line bg-line md:grid-cols-2">
          <Reveal>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[300px] flex-col bg-midnight p-8 transition-colors duration-500 hover:bg-[#19364b] md:p-12"
            >
              <MessageCircle className="text-teal" size={34} strokeWidth={1.3} />
              <div className="mt-auto">
                <p className="eyebrow mb-4">Direct enquiries</p>
                <h3 className="font-serif text-3xl md:text-4xl">WhatsApp</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">
                  Chat with our team about vehicles, prices and availability.
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-line pt-5 text-xs uppercase tracking-wider2 text-platinum">
                  Start a conversation
                  <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </div>
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href={phone ? `tel:${phone.replace(/\s+/g, '')}` : '#contact-details'}
              className="group flex min-h-[300px] flex-col bg-[#101b2a] p-8 transition-colors duration-500 hover:bg-[#17283b] md:p-12"
            >
              <Phone className="text-ember" size={34} strokeWidth={1.3} />
              <div className="mt-auto">
                <p className="eyebrow mb-4">Speak with us</p>
                <h3 className="font-serif text-3xl md:text-4xl">Call {businessName}</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">
                  Reach us directly for enquiries and assistance.
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-line pt-5 text-xs uppercase tracking-wider2 text-platinum">
                  {phone || 'Contact number not provided'}
                  <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </div>
            </a>
          </Reveal>

          <Reveal>
            <div className="flex min-h-[260px] flex-col bg-[#101b2a] p-8 md:p-12">
              <MapPin className="text-ember" size={34} strokeWidth={1.3} />
              <div className="mt-auto">
                <p className="eyebrow mb-4">Find us</p>
                <h3 className="font-serif text-3xl md:text-4xl">{location}</h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-white/55">
                  Visit the {businessName} showroom. Contact us for exact
                  directions before visiting.
                </p>
                {settings.opening_hours && (
                  <p className="mt-4 text-xs text-teal">
                    Opening hours: {settings.opening_hours}
                  </p>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative flex min-h-[260px] flex-col overflow-hidden bg-ember p-8 text-obsidian md:p-12">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-black/10" />
              <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-black/10" />
              <p className="relative text-[11px] uppercase tracking-wider2">
                Your next automobile
              </p>
              <div className="relative mt-auto">
                <h3 className="font-serif text-4xl leading-tight md:text-5xl">
                  Let's find the right one.
                </h3>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-3 border-b border-obsidian/50 pb-2 text-[11px] font-medium uppercase tracking-wider2"
                >
                  Enquire now <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {Object.entries(settings.social_links || {}).some(([, url]) => url?.trim()) && (
        <section className="container-x border-t border-line py-16">
          <p className="eyebrow mb-6">Follow {businessName}</p>
          <div className="flex flex-wrap gap-6">
            {Object.entries(settings.social_links || {})
              .filter(([, url]) => url?.trim())
              .map(([platform, url]) => (
                <a
                  key={platform}
                  href={url.startsWith('http') ? url : `https://${url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm capitalize text-platinum/65 transition hover:text-teal"
                >
                  {platform === 'x' ? 'X / Twitter' : platform}
                  <ArrowUpRight className="ml-1 inline" size={14} />
                </a>
              ))}
          </div>
        </section>
      )}

      <section className="border-t border-line bg-[#0B1422] py-24 text-center md:py-32">
        <Reveal>
          <div className="container-x">
            <p className="eyebrow mb-6">{businessName} / {location}</p>
            <h2 className="display mx-auto max-w-4xl text-5xl md:text-7xl">
              Your next automobile awaits.
            </h2>
            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/55">
              Start a conversation with our team and take the next step
              towards finding your vehicle.
            </p>
            <div className="mt-10">
              <Button href={whatsapp} variant="solid">
                Talk to {businessName}
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
