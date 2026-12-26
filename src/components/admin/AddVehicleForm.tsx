import { useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'

type Props = {
  onCancel: () => void
  onSuccess: () => void
}

const inputClass =
  'w-full border border-white/10 bg-obsidian px-4 py-3 text-sm text-white outline-none transition focus:border-teal'

const labelClass =
  'mb-2 block text-[10px] uppercase tracking-[0.2em] text-titanium'

export default function AddVehicleForm({ onCancel, onSuccess }: Props) {
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState('')
  const [bodyType, setBodyType] = useState('SUV')
  const [mileage, setMileage] = useState('')
  const [transmission, setTransmission] = useState('Automatic')
  const [fuelType, setFuelType] = useState('Petrol')
  const [price, setPrice] = useState('')
  const [trim, setTrim] = useState('')
  const [description, setDescription] = useState('')
  const [photos, setPhotos] = useState<File[]>([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!supabase) return

    if (photos.length === 0) {
      setError('Please select at least one vehicle photo.')
      return
    }

    if (photos.length > 10) {
      setError('You can upload a maximum of 10 photos.')
      return
    }

    setSaving(true)
    setError('')

    const uploadedPaths: string[] = []

    try {
      const imageUrls: string[] = []

      for (const photo of photos) {
        const extension = photo.name.split('.').pop()?.toLowerCase() || 'jpg'
        const path = `${crypto.randomUUID()}.${extension}`

        const { error: uploadError } = await supabase.storage
          .from('vehicle-images')
          .upload(path, photo, {
            cacheControl: '3600',
            upsert: false,
          })

        if (uploadError) throw uploadError

        uploadedPaths.push(path)

        const { data } = supabase.storage
          .from('vehicle-images')
          .getPublicUrl(path)

        imageUrls.push(data.publicUrl)
      }

      const slug = `${brand}-${model}-${year}`
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') + `-${Date.now()}`

      const { error: insertError } = await supabase
        .from('vehicles')
        .insert({
          slug,
          brand: brand.trim(),
          model: model.trim(),
          year: Number(year),
          body_type: bodyType,
          mileage_km: Number(mileage || 0),
          transmission,
          fuel_type: fuelType,
          price_ngn: Number(price),
          images: imageUrls,
          trim: trim.trim() || null,
          description: description.trim() || null,
          featured: false,
          status: 'available',
        })

      if (insertError) throw insertError

      onSuccess()
    } catch (err) {
      if (uploadedPaths.length > 0) {
        await supabase.storage.from('vehicle-images').remove(uploadedPaths)
      }

      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="mx-auto max-w-5xl px-6 py-14 md:px-12 lg:px-20"
    >
      <button
        type="button"
        onClick={onCancel}
        className="mb-10 text-[10px] uppercase tracking-[0.2em] text-teal hover:text-ember"
      >
        ← Back to Dashboard
      </button>

      <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-ember">
        Inventory management
      </p>

      <h1 className="mb-3 font-serif text-5xl font-light text-white md:text-6xl">
        Add a <span className="text-titanium">Vehicle.</span>
      </h1>

      <p className="mb-12 text-sm text-titanium">
        Enter the vehicle information and upload its showroom photographs.
      </p>

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="border border-white/10 bg-midnight/50 p-6 md:p-8">
          <h2 className="mb-7 font-serif text-2xl text-white">
            Vehicle information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className={labelClass}>Brand *</label>
              <input
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. Lexus"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Model *</label>
              <input
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. RX 350"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Year *</label>
              <input
                required
                type="number"
                min="1900"
                max="2035"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2023"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Body type *</label>
              <select
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value)}
                className={inputClass}
              >
                <option value="SUV">SUV</option>
                <option value="Car">Car</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Mileage (KM) *</label>
              <input
                required
                type="number"
                min="0"
                value={mileage}
                onChange={(e) => setMileage(e.target.value)}
                placeholder="25000"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Transmission *</label>
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className={inputClass}
              >
                <option>Automatic</option>
                <option>Manual</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Fuel type *</label>
              <select
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className={inputClass}
              >
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Hybrid</option>
                <option>Electric</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Price (₦) *</label>
              <input
                required
                type="number"
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="45000000"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Trim / Edition</label>
              <input
                value={trim}
                onChange={(e) => setTrim(e.target.value)}
                placeholder="e.g. F Sport"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Description</label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell customers about this vehicle..."
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="border border-white/10 bg-midnight/50 p-6 md:p-8">
          <h2 className="mb-3 font-serif text-2xl text-white">
            Vehicle photographs
          </h2>

          <p className="mb-6 text-xs text-titanium">
            Select up to 10 images. The first image will be the main showroom
            photograph.
          </p>

          <label className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-white/20 bg-obsidian/60 px-5 py-12 text-center transition hover:border-teal">
            <span className="mb-3 text-3xl text-teal">＋</span>
            <span className="text-xs uppercase tracking-[0.2em] text-white">
              Select vehicle photos
            </span>
            <span className="mt-2 text-xs text-titanium">
              JPG, PNG or WEBP
            </span>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="hidden"
              onChange={(e) => {
                setPhotos(Array.from(e.target.files ?? []))
                setError('')
              }}
            />
          </label>

          {photos.length > 0 && (
            <p className="mt-4 text-xs text-teal">
              {photos.length} photo(s) selected
            </p>
          )}

          {photos.length > 0 && (
            <ul className="mt-3 space-y-2 text-xs text-titanium">
              {photos.map((photo) => (
                <li key={`${photo.name}-${photo.lastModified}`}>
                  {photo.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {error && (
          <p className="border border-ember/30 bg-ember/5 p-4 text-sm text-ember">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-4">
          <button
            type="submit"
            disabled={saving}
            className="bg-teal px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-ember disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? 'Saving vehicle...' : 'Save vehicle'}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="border border-white/15 px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-titanium transition hover:border-ember hover:text-ember"
          >
            Cancel
          </button>
        </div>
      </form>
    </motion.section>
  )
}