import type { Vehicle } from '@/types/vehicle'

/** AutoSat's WhatsApp number (the one behind the floating WhatsApp icon).
 *  Every WhatsApp button on the site is built from this single value, so they all open the same direct chat. */
export const WHATSAPP_NUMBER = '2348183533837'

/** Direct chat with AutoSat, no message pre-filled (used by the floating icon). */
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`

/** Direct chat with AutoSat with a pre-filled message. Pass a vehicle to mention it by name. */
export const whatsappLink = (v?: Vehicle) => {
  const text = v ? `Hello AutoSat, I am interested in the ${v.year} ${v.brand} ${v.model}${v.trim ? ' ' + v.trim : ''}.` : 'Hello AutoSat, I would like to enquire about your vehicles.'
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`
}
