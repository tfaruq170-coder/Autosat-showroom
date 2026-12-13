export type BodyType = 'Car' | 'SUV'
/** A labelled row, entered by the admin. Used for specifications and wheel details. */
export interface SpecRow { label: string; value: string }
/**
 * Core fields are required for every listing. Everything below `description` is optional:
 * the detail page renders a section only when the listing has data for it, and nothing is ever invented.
 */
export interface Vehicle {
  id: string; slug: string; brand: string; model: string; year: number
  bodyType: BodyType; mileageKm: number; transmission: 'Automatic' | 'Manual'
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric'
  priceNgn: number // seller-defined
  images: string[] // first image is the hero and the inventory card photo
  /** Optional focal point for the main photo (CSS object-position, e.g. '50% 80%') so the car stays in frame when the picture is cropped. */
  focus?: string
  featured?: boolean
  trim?: string
  description?: string
  imageLabels?: string[] // optional caption per image, same order as `images`
  specs?: SpecRow[] // free-form, ordered by the admin
  highlights?: string[]
  wheels?: SpecRow[]
  /** Shown only when `verified` is true. Each measurement is optional. */
  dimensions?: { verified: boolean; lengthMm?: number; widthMm?: number; heightMm?: number; wheelbaseMm?: number }
}
