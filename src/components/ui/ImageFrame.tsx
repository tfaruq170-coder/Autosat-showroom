import { useState } from 'react'
import { motion } from 'framer-motion'
interface Props { src?: string; alt: string; className?: string; zoomOnHover?: boolean; label?: string; objectPosition?: string }
/** Image that never shows an empty box: if a photo is missing or fails to load, the AutoSat placeholder picture is shown instead. */
const FALLBACK = '/images/vehicle-placeholder.jpg'
export default function ImageFrame({ src, alt, className = '', zoomOnHover, label, objectPosition }: Props) {
  const [failed, setFailed] = useState(!src)
  return (
    <div className={`relative overflow-hidden bg-midnight ${className}`}>
      {failed ? (
        <>
          <img src={FALLBACK} alt="" aria-hidden className="h-full w-full object-cover" style={{ objectPosition }} />
          <span className="eyebrow absolute bottom-4 left-5 right-5 line-clamp-2 opacity-70 [overflow-wrap:anywhere]">{label ?? alt}</span>
        </>
      ) : (
        <motion.img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)}
          className="h-full w-full object-cover" style={{ objectPosition }} whileHover={zoomOnHover ? { scale: 1.06 } : undefined} whileTap={zoomOnHover ? { scale: 1.03 } : undefined}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} />
      )}
    </div>
  )
}
