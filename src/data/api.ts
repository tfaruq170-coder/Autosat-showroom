
import type { Vehicle } from '@/types/vehicle'
import { vehicles } from './vehicles'
import { supabase } from '@/lib/supabase'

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

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    brand: row.brand,
    model: row.model,
    year: row.year,
    bodyType: row.body_type,
    mileageKm: row.mileage_km,
    transmission: row.transmission,
    fuelType: row.fuel_type,
    priceNgn: Number(row.price_ngn),
    images: row.images ?? [],
    focus: row.focus,
    featured: row.featured,
    trim: row.trim,
    description: row.description,
    imageLabels: row.image_labels,
    specs: row.specs ?? [],
    highlights: row.highlights ?? [],
    wheels: row.wheels ?? [],
    dimensions: row.dimensions,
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

