import { vehicles } from './vehicles'
import type { Vehicle } from '@/types/vehicle'
// Single data seam: swap bodies for supabase.from('vehicles') queries later; UI stays unchanged.
export const getVehicles = async (): Promise<Vehicle[]> => vehicles
export const getFeaturedVehicles = async (): Promise<Vehicle[]> => vehicles.filter(v => v.featured)
export const getVehicleBySlug = async (slug: string) => vehicles.find(v => v.slug === slug) ?? null
