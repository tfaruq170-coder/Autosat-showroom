import type { Variants } from 'framer-motion'
export const ease = [0.22, 1, 0.36, 1] as const
/** Slow-in, slow-out curve used for the card-to-page expansion. */
export const cinematic = [0.65, 0, 0.15, 1] as const
export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } }
export const rise: Variants = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }
