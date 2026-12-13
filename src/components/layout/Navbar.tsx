import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
const links = [{ to: '/inventory', label: 'Inventory' }, { to: '/about', label: 'About' }, { to: '/contact', label: 'Contact' }]
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${scrolled || open ? 'bg-obsidian/85 backdrop-blur-xl border-b border-line py-2' : 'py-5'}`}>
      <div className="container-x flex items-center justify-between">
        <Link to="/" aria-label="AutoSat home" onClick={() => setOpen(false)}><img src="/images/logo-full.png" alt="AutoSat. Satisfying automobile desire." className={`w-auto transition-all duration-700 ${scrolled || open ? 'h-11' : 'h-14'}`} /></Link>
        <nav className="hidden items-center gap-12 md:flex">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `relative text-[11px] uppercase tracking-wider2 transition-colors hover:text-white ${isActive ? 'text-white' : 'text-platinum/70'}`}>{l.label}</NavLink>
          ))}
        </nav>
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)} className="relative h-8 w-8 md:hidden">
          <span className={`absolute left-1 right-1 h-px bg-white transition-all duration-500 ${open ? 'top-4 rotate-45' : 'top-3'}`} />
          <span className={`absolute left-1 right-1 h-px bg-white transition-all duration-500 ${open ? 'top-4 -rotate-45' : 'top-5'}`} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden md:hidden">
            <div className="container-x flex flex-col gap-6 py-10">
              {links.map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
                  <Link to={l.to} onClick={() => setOpen(false)} className="font-serif text-4xl font-light">{l.label}</Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
