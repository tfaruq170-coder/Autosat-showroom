
import type { Vehicle } from '@/types/vehicle'
import { vehicles } from './vehicles'
import { supabase } from '@/lib/supabase'

/**
 * Safely converts Supabase JSON values into usable arrays.
 * Prevents null or malformed image data from crashing the showroom.
 */
function safeStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string =>
        typeof item === 'string' && item.trim().length > 0
    )
  }

  if (typeof value === 'string') {
    try {
      const parsed: unknown = JSON.parse(value)
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is string =>
            typeof item === 'string' && item.trim().length > 0
        )
      }
    } catch {
      return value.trim() ? [value] : []
    }
  }

  return []
}

const getLiveVehicles = async (): Promise<Vehicle[]> => {
  if (!supabase) return vehicles

  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('status', 'available')
    .order('created_at', { ascending: false })

  if (error || !data) {
    console.error('Supabase vehicle fetch failed:', error)
    return vehicles
  }

  return data.map((row): Vehicle => ({
    id: row.id,
    slug: row.slug,
    brand: row.brand,
    model: row.model,
    year: row.year,
    bodyType: row.body_type,
    mileageKm: row.mileage_km ?? 0,
    transmission: row.transmission,
    fuelType: row.fuel_type,
    priceNgn: Number(row.price_ngn),
    images: safeStringArray(row.images),
    focus: row.focus ?? undefined,
    featured: row.featured ?? false,
    trim: row.trim ?? undefined,
    description: row.description ?? undefined,
    imageLabels: safeStringArray(row.image_labels),
    specs: Array.isArray(row.specs) ? row.specs : [],
    highlights: safeStringArray(row.highlights),
    wheels: Array.isArray(row.wheels) ? row.wheels : [],
    dimensions: row.dimensions ?? undefined,
  }))
}

export const getVehicles = async (): Promise<Vehicle[]> => {
  return getLiveVehicles()
}

export const getFeaturedVehicles = async (): Promise<Vehicle[]> => {
  const allVehicles = await getLiveVehicles()
  return allVehicles.filter(vehicle => vehicle.featured)
}

export const getVehicleBySlug = async (slug: string) => {
  const allVehicles = await getLiveVehicles()
  return allVehicles.find(vehicle => vehicle.slug === slug) ?? null
}
