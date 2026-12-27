
import type { Vehicle } from '@/types/vehicle'
import { vehicles } from './vehicles'
import { supabase } from '@/lib/supabase'

export interface DealershipSettings {
  id: string
  business_name: string
  tagline: string
  whatsapp_number: string
  phone_number: string
  email: string
  location: string
  opening_hours: string
  social_links: Record<string, string>
  updated_at?: string
}

export const DEFAULT_DEALERSHIP_SETTINGS: DealershipSettings = {
  id: 'main',
  business_name: 'AutoSat',
  tagline: 'Satisfying Automobile desires',
  whatsapp_number: '',
  phone_number: '',
  email: '',
  location: 'Ikeja, Lagos, Nigeria',
  opening_hours: '',
  social_links: {},
}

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

// Fetch dealership settings from Supabase.
export const getDealershipSettings =
  async (): Promise<DealershipSettings> => {
    if (!supabase) return DEFAULT_DEALERSHIP_SETTINGS

    const { data, error } = await supabase
      .from('dealership_settings')
      .select('*')
      .eq('id', 'main')
      .maybeSingle()

    if (error) {
      console.error('Dealership settings fetch failed:', error)
      return DEFAULT_DEALERSHIP_SETTINGS
    }

    if (!data) return DEFAULT_DEALERSHIP_SETTINGS

    return {
      ...DEFAULT_DEALERSHIP_SETTINGS,
      ...data,
      social_links:
        data.social_links &&
        typeof data.social_links === 'object' &&
        !Array.isArray(data.social_links)
          ? data.social_links
          : {},
    }
  }

// Save dealership settings. Only an authenticated admin can do this.
export const saveDealershipSettings = async (
  settings: Partial<DealershipSettings>
): Promise<DealershipSettings> => {
  if (!supabase) {
    throw new Error('Supabase is not configured.')
  }

  const payload = {
    ...DEFAULT_DEALERSHIP_SETTINGS,
    ...settings,
    id: 'main',
    updated_at: new Date().toISOString(),
  }

  const { data, error } = await supabase
    .from('dealership_settings')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single()

  if (error) {
    console.error('Dealership settings save failed:', error)
    throw new Error(error.message)
  }

  return {
    ...DEFAULT_DEALERSHIP_SETTINGS,
    ...data,
    social_links:
      data.social_links &&
      typeof data.social_links === 'object' &&
      !Array.isArray(data.social_links)
        ? data.social_links
        : {},
  }
}
