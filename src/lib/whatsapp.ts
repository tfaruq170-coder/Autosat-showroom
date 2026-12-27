
import type { Vehicle } from '@/types/vehicle'

export const WHATSAPP_NUMBER = '2348183533837'

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`

export const whatsappLink = (
  v?: Vehicle,
  phoneNumber: string = WHATSAPP_NUMBER
) => {
  const number = phoneNumber.replace(/\D/g, '')

  const text = v
    ? `Hello AutoSat, I am interested in the ${v.year} ${v.brand} ${v.model}${v.trim ? ' ' + v.trim : ''}.`
    : 'Hello AutoSat, I would like to enquire about your vehicles.'

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
