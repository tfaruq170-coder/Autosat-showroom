import { motion } from 'framer-motion'
import type { BodyType, Vehicle } from '@/types/vehicle'
import { ease } from '@/lib/motion'
type Dims = NonNullable<Vehicle['dimensions']>
const mm = (n: number) => `${new Intl.NumberFormat('en-NG').format(n)} mm`
const outline: Record<BodyType, { body: string; glass: string }> = {
  Car: { body: 'M70 285 L62 248 Q62 232 78 228 L160 214 L262 112 Q272 104 286 104 H548 Q566 104 578 114 L700 204 L808 220 Q840 228 846 252 L848 285 Z', glass: 'M170 214 L266 124 Q272 118 282 118 H540 Q552 118 560 126 L668 206 Z' },
  SUV: { body: 'M70 285 L66 160 Q66 130 90 116 L150 104 H610 Q630 104 645 118 L735 200 L810 214 Q846 224 850 252 L852 285 Z', glass: 'M110 130 L120 118 H606 Q620 118 632 130 L716 204 H100 Z' },
}
const draw = (delay = 0, d = 1.8) => ({ pathLength: 1, style: { strokeDasharray: 1 }, initial: { strokeDashoffset: 1 }, whileInView: { strokeDashoffset: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: d, ease, delay } })
const fade = (delay: number) => ({ initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true }, transition: { duration: 0.8, delay } })

/** Renders ONLY the measurements the admin has verified and supplied; absent values are simply not drawn.
 *  The outline is a generic, illustrative silhouette for the body type (not to scale). */
export default function Blueprint({ dims, bodyType }: { dims: Dims; bodyType: BodyType }) {
  if (!dims.verified) return null
  const { lengthMm: L, widthMm: W, heightMm: H, wheelbaseMm: WB } = dims
  const drawing = L || H || WB
  if (!drawing && !W) return null
  const o = outline[bodyType], line = { stroke: '#8996A8', strokeWidth: 1 }
  return (
    <div className="relative overflow-hidden border border-line bg-midnight/40 [background-image:linear-gradient(rgba(193,203,216,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(193,203,216,0.05)_1px,transparent_1px)] [background-size:40px_40px]">
      {drawing && (
        <svg viewBox="0 0 940 440" className="block h-auto w-full" role="img" aria-label="Illustrative side view with the supplied measurements">
          <motion.path d={o.body} fill="none" stroke="#C1CBD8" strokeWidth="1.5" {...draw(0, 2.4)} />
          <motion.path d={o.glass} fill="none" stroke="#8996A8" strokeWidth="1" {...draw(0.4, 2)} />
          {[240, 690].map(x => <g key={x}><motion.circle cx={x} cy={288} r={52} fill="none" stroke="#C1CBD8" strokeWidth="1.5" {...draw(0.8)} /><motion.circle cx={x} cy={288} r={30} fill="none" stroke="#8996A8" strokeWidth="1" {...draw(1.1)} /></g>)}
          <path d="M20 340 H900" stroke="#8996A8" strokeOpacity=".5" strokeDasharray="4 6" />
          {WB && <motion.g {...fade(1.6)}><path d="M240 300 V378 M690 300 V378" {...line} strokeDasharray="3 4" /><path d="M240 372 H690 M240 366 V378 M690 366 V378" {...line} /><text x="465" y="364" textAnchor="middle" fill="#C1CBD8" fontSize="12" letterSpacing="2">WHEELBASE {mm(WB)}</text></motion.g>}
          {L && <motion.g {...fade(1.9)}><path d="M70 290 V418 M848 290 V418" {...line} strokeDasharray="3 4" /><path d="M70 412 H848 M70 406 V418 M848 406 V418" {...line} /><text x="459" y="404" textAnchor="middle" fill="#fff" fontSize="13" letterSpacing="2">LENGTH {mm(L)}</text></motion.g>}
          {H && <motion.g {...fade(2.2)}><path d="M600 104 H904 M850 340 H904" {...line} strokeDasharray="3 4" /><path d="M898 104 V340 M892 104 H904 M892 340 H904" {...line} /><text transform="translate(922 222) rotate(-90)" textAnchor="middle" fill="#fff" fontSize="13" letterSpacing="2">HEIGHT {mm(H)}</text></motion.g>}
        </svg>
      )}
      <p className={`${drawing ? 'border-t border-line' : ''} px-6 py-4 text-xs uppercase tracking-[0.2em] text-titanium`}>
        {W && <>Width <span className="ml-3 mr-8 text-white">{mm(W)}</span></>}
        <span className="normal-case tracking-normal">{drawing ? 'Illustrative outline, not to scale. Measurements supplied by AutoSat.' : 'Measurement supplied by AutoSat.'}</span>
      </p>
    </div>
  )
}
