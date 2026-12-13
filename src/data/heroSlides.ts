export interface HeroSlide {
  src: string
  alt: string
  /** object-position on desktop (≥1024px) and on phones/tablets (stacked layout) */
  posDesktop: string
  posMobile: string
  /** very tall photos get a feathered portrait panel on a blurred backdrop on desktop */
  tall?: boolean
}
// Order alternates bright and moody frames. Replace files in /public/images/hero/ to change them.
export const heroSlides: HeroSlide[] = [
  { src: '/images/hero/01-lexus-rx.jpg', alt: 'Silver Lexus RX on a mountain road at sunset', posDesktop: '58% 28%', posMobile: '46% center' },
  { src: '/images/hero/02-lexus-is-white.jpg', alt: 'White Lexus IS beside a marina and city skyline', posDesktop: '56% 92%', posMobile: '56% 85%' },
  { src: '/images/hero/03-lexus-is-grey.jpg', alt: 'Close view of a grey Lexus IS in winter light', posDesktop: '50% 58%', posMobile: '50% 58%', tall: true },
  { src: '/images/hero/04-toyota-camry.jpg', alt: 'White Toyota Camry on a rooftop car park', posDesktop: '50% 72%', posMobile: '50% 72%' },
  { src: '/images/hero/05-mazda3.jpg', alt: 'Grey Mazda3 sedan', posDesktop: '50% 50%', posMobile: '60% 60%' },
]
