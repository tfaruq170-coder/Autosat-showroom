import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink pt-24 pb-10">
      <div className="container-x grid gap-16 md:grid-cols-[6fr_3fr_3fr] md:gap-x-12">
        <div>
          <img src="/images/logo-full.png" alt="AutoSat logo" className="w-72 max-w-full" />
        </div>
        <div>
          <p className="eyebrow mb-6">Explore</p>
          <ul className="space-y-4 text-sm text-white/70">
            {[['/inventory', 'Inventory'], ['/about', 'About AutoSat'], ['/contact', 'Contact']].map(([to, l]) => (
              <li key={to}><Link to={to} className="transition-colors hover:text-white">{l}</Link></li>))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-6">Visit</p>
          <p className="text-sm leading-relaxed text-white/50">Showroom address and contact details will appear here once confirmed by AutoSat.</p>
        </div>
      </div>
      <div className="container-x mt-20 flex flex-col gap-3 border-t border-line pt-8 text-xs text-white/35 md:flex-row md:justify-between">
        <span>&copy; {new Date().getFullYear()} AutoSat. All rights reserved.</span>
        <Link to="/admin" className="hover:text-white/60">Staff</Link>
      </div>
    </footer>
  )
}
