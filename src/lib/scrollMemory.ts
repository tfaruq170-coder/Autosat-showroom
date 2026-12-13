/** Remembers where the visitor was on the inventory page so Back returns them to the same spot. */
let y = 0
export const rememberInventoryScroll = () => { y = window.scrollY }
export const recalledInventoryScroll = () => y
/** Start tracking; only records while the browser is actually on /inventory (not on a vehicle page). */
export function trackInventoryScroll() {
  const on = () => { if (window.location.pathname.replace(/\/$/, '') === '/inventory') y = window.scrollY }
  window.addEventListener('scroll', on, { passive: true })
  return () => window.removeEventListener('scroll', on)
}
