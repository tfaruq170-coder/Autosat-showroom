import type { Vehicle } from '@/types/vehicle'
// SAMPLE DATA ONLY. Listings deliberately differ in how much they contain, to show the detail page adapting.
// Names and prices are placeholders. Replace with Supabase rows.
// Every listing uses photos of the car it names. A listing saved without photos shows the AutoSat placeholder picture.
export const vehicles: Vehicle[] = [
  { id: '1', slug: 'lexus-rx-2020', brand: 'Lexus', model: 'RX', year: 2020, bodyType: 'SUV', mileageKm: 28400, transmission: 'Automatic', fuelType: 'Petrol', priceNgn: 68000000, focus: '55% 55%', images: ['/images/vehicles/lexus-rx.jpg'], featured: true },
  { id: '2', slug: 'lexus-is-white-2023', brand: 'Lexus', model: 'IS 350', trim: 'F Sport', year: 2023, bodyType: 'Car', mileageKm: 9800, transmission: 'Automatic', fuelType: 'Petrol', priceNgn: 92000000, featured: true,
    // Detail content below was taken from the client's reference poster to demonstrate the layout.
    // Replace with admin-entered, verified data before launch.
    focus: '55% 82%', images: ['/images/vehicles/lexus-is-white.jpg', '/images/vehicles/lexus-is-white-2.jpg', '/images/vehicles/lexus-is-white-3.jpg'],
    imageLabels: ['Front three-quarter', 'Front detail', 'Side detail'],
    description: 'The Lexus IS 350 F Sport, reimagined with a wider stance and performance upgrades.',
    specs: [{ label: 'Engine', value: '3.5L V6' }, { label: 'Power', value: '311 HP / 280 LB-FT' }, { label: 'Drivetrain', value: 'RWD' }, { label: 'Transmission', value: '8-speed automatic' }, { label: 'Weight (est.)', value: '3,825 lbs' }],
    highlights: ['Widebody kit (FRP)', 'Front lip splitter (carbon fibre)', 'Front fender vents (carbon fibre)', 'Side skirts (carbon fibre)', 'Rear diffuser (carbon fibre)', 'Ducktail spoiler (carbon fibre)', 'Quad exhaust rear valance', 'Air ride system', 'Custom 20-inch forged wheels'],
    wheels: [{ label: 'Front', value: '20 x 8.5J ET22' }, { label: 'Rear', value: '20 x 10.5J ET15' }, { label: 'Tyres', value: '245/30R20 front, 275/30R20 rear' }],
    dimensions: { verified: true, lengthMm: 4710, widthMm: 1840, heightMm: 1425, wheelbaseMm: 2800 } },
  { id: '3', slug: 'lexus-is-grey-2022', brand: 'Lexus', model: 'IS', year: 2022, bodyType: 'Car', mileageKm: 15600, transmission: 'Automatic', fuelType: 'Petrol', priceNgn: 84000000, focus: '50% 50%', images: ['/images/vehicles/lexus-is-grey.jpg'], featured: true },
  { id: '4', slug: 'toyota-camry-2021', brand: 'Toyota', model: 'Camry', year: 2021, bodyType: 'Car', mileageKm: 31200, transmission: 'Automatic', fuelType: 'Petrol', priceNgn: 41000000, focus: '50% 74%', images: ['/images/vehicles/toyota-camry.jpg', '/images/vehicles/toyota-camry-2.jpg'], featured: true },
  // Name and trim come from the supplied photo's file name; mileage and price are placeholders.
  { id: '5', slug: 'mazda-3-sedan-2026', brand: 'Mazda', model: '3 Sedan', trim: '2.5 S Select Sport', year: 2026, bodyType: 'Car', mileageKm: 0, transmission: 'Automatic', fuelType: 'Petrol', priceNgn: 38000000, focus: '55% 62%', images: ['/images/vehicles/mazda3.jpg'] },
]
