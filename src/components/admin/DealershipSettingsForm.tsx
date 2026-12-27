
import { useEffect, useState, type FormEvent } from 'react'
import {
  getDealershipSettings,
  saveDealershipSettings,
  type DealershipSettings,
  DEFAULT_DEALERSHIP_SETTINGS,
} from '@/data/api'
import { motion } from 'framer-motion'

type Props = {
  onBack: () => void
}

const inputClass =
  'w-full border border-white/10 bg-obsidian px-4 py-3 text-sm text-white outline-none transition focus:border-teal'

const labelClass =
  'mb-2 block text-[10px] uppercase tracking-[0.2em] text-titanium'

export default function DealershipSettingsForm({ onBack }: Props) {
  const [settings, setSettings] = useState<DealershipSettings>(
    DEFAULT_DEALERSHIP_SETTINGS
  )
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    let active = true

    getDealershipSettings()
      .then(data => {
        if (active) setSettings(data)
      })
      .catch(err => {
        if (active) setError(err.message || 'Could not load settings.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const updateField = (
    field: keyof DealershipSettings,
    value: string
  ) => {
    setSettings(previous => ({
      ...previous,
      [field]: value,
    }))
    setSuccess('')
  }

  const updateSocial = (field: string, value: string) => {
    setSettings(previous => ({
      ...previous,
      social_links: {
        ...previous.social_links,
        [field]: value,
      },
    }))
    setSuccess('')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const saved = await saveDealershipSettings(settings)
      setSettings(saved)
      setSuccess('Dealership settings saved successfully.')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not save dealership settings.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center">
        <motion.div
          className="mb-5 h-px w-16 origin-left bg-teal"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
        <p className="text-[10px] tracking-[0.3em] text-titanium">
          LOADING DEALERSHIP SETTINGS
        </p>
      </div>
    )
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-[1100px]"
    >
      <button
        type="button"
        onClick={onBack}
        className="mb-12 text-[10px] uppercase tracking-[0.24em] text-teal transition hover:text-ember"
      >
        ← Back to Dashboard
      </button>

      <div className="mb-12">
        <p className="mb-5 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-ember">
          <span className="h-px w-9 bg-ember" />
          Workspace configuration
        </p>

        <h1 className="font-serif text-5xl font-light text-white md:text-7xl">
          Dealership <span className="text-titanium">Settings.</span>
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-titanium">
          Manage your dealership information and customer contact details.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        <section className="border border-white/[0.09] bg-midnight/60 p-6 md:p-9">
          <h2 className="mb-8 font-serif text-2xl font-light text-white">
            Business information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className={labelClass}>Business name</label>
              <input
                className={inputClass}
                value={settings.business_name}
                onChange={e => updateField('business_name', e.target.value)}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Tagline</label>
              <input
                className={inputClass}
                value={settings.tagline}
                onChange={e => updateField('tagline', e.target.value)}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Showroom location</label>
              <input
                className={inputClass}
                value={settings.location}
                onChange={e => updateField('location', e.target.value)}
                placeholder="Ikeja, Lagos, Nigeria"
              />
            </div>

            <div>
              <label className={labelClass}>Opening hours</label>
              <input
                className={inputClass}
                value={settings.opening_hours}
                onChange={e => updateField('opening_hours', e.target.value)}
                placeholder="Monday – Saturday, 9am – 6pm"
              />
            </div>
          </div>
        </section>

        <section className="border border-white/[0.09] bg-midnight/60 p-6 md:p-9">
          <h2 className="mb-8 font-serif text-2xl font-light text-white">
            Contact information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className={labelClass}>WhatsApp number</label>
              <input
                className={inputClass}
                value={settings.whatsapp_number}
                onChange={e => updateField('whatsapp_number', e.target.value)}
                placeholder="2348012345678"
              />
            </div>

            <div>
              <label className={labelClass}>Phone number</label>
              <input
                className={inputClass}
                value={settings.phone_number}
                onChange={e => updateField('phone_number', e.target.value)}
                placeholder="+234..."
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Business email</label>
              <input
                type="email"
                className={inputClass}
                value={settings.email}
                onChange={e => updateField('email', e.target.value)}
                placeholder="Enter business email"
              />
            </div>
          </div>
        </section>

        <section className="border border-white/[0.09] bg-midnight/60 p-6 md:p-9">
          <h2 className="mb-3 font-serif text-2xl font-light text-white">
            Social media
          </h2>

          <p className="mb-8 text-sm text-titanium">
            Add the links to your official dealership social accounts.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {['instagram', 'facebook', 'tiktok', 'x', 'youtube'].map(platform => (
              <div key={platform}>
                <label className={labelClass}>
                  {platform === 'x' ? 'X / Twitter' : platform}
                </label>
                <input
                  className={inputClass}
                  value={settings.social_links?.[platform] ?? ''}
                  onChange={e => updateSocial(platform, e.target.value)}
                  placeholder={`https://${platform}.com/...`}
                />
              </div>
            ))}
          </div>
        </section>

        <div className="border-t border-white/[0.09] pt-8">
          {error && (
            <div className="mb-5 border border-red-500/30 bg-red-500/[0.06] p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 border border-teal/30 bg-teal/[0.06] p-4 text-sm text-teal">
              ✓ {success}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-titanium">
              Changes are saved to your dealership database.
            </p>

            <button
              type="submit"
              disabled={saving}
              className="bg-ember px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-obsidian transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? 'Saving settings...' : 'Save dealership settings'}
            </button>
          </div>
        </div>
      </form>
    </motion.section>
  )
}
