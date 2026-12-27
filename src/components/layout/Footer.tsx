
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getDealershipSettings,
  DEFAULT_DEALERSHIP_SETTINGS,
  type DealershipSettings,
} from '@/data/api'

export default function Footer() {
  const [settings, setSettings] = useState<DealershipSettings>(
    DEFAULT_DEALERSHIP_SETTINGS
  )

  useEffect(() => {
    getDealershipSettings()
      .then(setSettings)
      .catch(error => console.error('Could not load footer settings:', error))
  }, [])

  const phone = settings.phone_number
  const whatsapp = settings.whatsapp_number

  return (
    <footer className="border-t border-line bg-ink pt-24 pb-10">
      <div className="container-x grid gap-16 md:grid-cols-[6fr_3fr_3fr] md:gap-x-12">
        <div>
          <img
            src="/images/logo-full.png"
            alt="AutoSat logo"
            className="w-72 max-w-full"
          />
          <p className="mt-6 max-w-xs text-sm leading-7 text-white/40">
            {settings.tagline || 'Satisfying Automobile desires'}
          </p>
        </div>

        <div>
          <p className="eyebrow mb-6">Explore</p>
          <ul className="space-y-4 text-sm text-white/70">
            {[
              ['/inventory', 'Inventory'],
              ['/about', 'About AutoSat'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-6">Visit</p>

          <div className="space-y-4 text-sm leading-relaxed text-white/50">
            <p>{settings.location || 'Ikeja, Lagos, Nigeria'}</p>

            {settings.opening_hours && (
              <p>
                <span className="text-white/80">Opening hours</span>
                <br />
                {settings.opening_hours}
              </p>
            )}

            {phone && (
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="block transition-colors hover:text-teal"
              >
                {phone}
              </a>
            )}

            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors hover:text-teal"
              >
                Chat on WhatsApp
              </a>
            )}

            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                className="block transition-colors hover:text-teal"
              >
                {settings.email}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="container-x mt-20 flex flex-col gap-3 border-t border-line pt-8 text-xs text-white/35 md:flex-row md:justify-between">
        <span>
          &copy; {new Date().getFullYear()} {settings.business_name || 'AutoSat'}. All rights reserved.
        </span>
        <Link to="/admin" className="hover:text-white/60">
          Staff
        </Link>
      </div>
    </footer>
  )
}
