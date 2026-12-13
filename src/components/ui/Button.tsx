import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
interface Props { to?: string; href?: string; onClick?: () => void; children: ReactNode; variant?: 'solid' | 'outline' }
/** solid = orange-red, reserved for primary CTAs. outline = everything else. */
export default function Button({ to, href, onClick, children, variant = 'outline' }: Props) {
  const base = 'group inline-flex items-center gap-4 px-8 py-4 text-[11px] font-normal uppercase tracking-wider2 transition-all duration-500'
  const style = variant === 'solid' ? 'bg-ember text-obsidian hover:brightness-110' : 'border border-platinum/35 text-white hover:border-teal hover:bg-teal/10'
  const inner = <>{children}<span aria-hidden className="inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-12" /></>
  if (onClick) return <button type="button" onClick={onClick} className={`${base} ${style}`}>{inner}</button>
  return to ? <Link to={to} className={`${base} ${style}`}>{inner}</Link>
    : <a href={href} target="_blank" rel="noreferrer" className={`${base} ${style}`}>{inner}</a>
}
