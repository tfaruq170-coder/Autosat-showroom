import { useCallback, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type MotionStyle } from 'framer-motion'
import { heroSlides } from '@/data/heroSlides'

export const SLIDE_MS = 7500
const N = heroSlides.length
const soft = [0.4, 0, 0.2, 1] as const

/** State for the slideshow. Advancing is driven by the progress bar's CSS animation ending,
 *  so pausing the bar pauses the slideshow with no timers to keep in sync. */
export function useSlideshow() {
  const reduce = !!useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(reduce)
  const go = useCallback((i: number) => setIndex(((i % N) + N) % N), [])
  const next = useCallback(() => setIndex(i => (i + 1) % N), [])
  return { index, paused, setPaused, go, next, reduce }
}

/** The photographs: each new one dissolves in slowly over the previous while both keep drifting. */
export function SlideLayer({ index, reduce }: { index: number; reduce: boolean }) {
  const s = heroSlides[index]
  const pos = { '--d': s.posDesktop, '--m': s.posMobile } as unknown as MotionStyle
  const dissolve = reduce ? 0.4 : 2.4
  return (
    <div className="absolute inset-0 overflow-hidden bg-obsidian">
      <AnimatePresence initial={false}>
        <motion.div key={index} className="absolute inset-0"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          exit={{ opacity: 0.999, transition: { duration: dissolve + 0.1, ease: 'linear' } }}
          transition={{ duration: dissolve, ease: soft }}>
          {s.tall && <img src={s.src} alt="" aria-hidden className="absolute -inset-[6%] hidden h-[112%] w-[112%] object-cover blur-[30px] brightness-50 lg:block" />}
          <motion.img src={s.src} alt={s.alt} style={pos}
            initial={{ scale: reduce ? 1 : 1.14 }} animate={{ scale: reduce ? 1 : 1.02 }} transition={{ duration: 13, ease: [0.25, 0.1, 0.25, 1] }}
            className={s.tall
              ? 'absolute inset-0 h-full w-full object-cover [object-position:var(--m)] lg:inset-y-0 lg:left-auto lg:right-[12%] lg:w-auto lg:[aspect-ratio:720/1280] lg:[mask-image:linear-gradient(to_right,transparent,#000_16%,#000_84%,transparent)]'
              : 'absolute inset-0 h-full w-full object-cover [object-position:var(--m)] lg:[object-position:var(--d)]'} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

interface ControlsProps { index: number; paused: boolean; reduce: boolean; setPaused: (p: boolean) => void; go: (i: number) => void; next: () => void }
export function SlideControls({ index, paused, reduce, setPaused, go, next }: ControlsProps) {
  return (
    <div className="absolute right-4 top-[calc(54svh-110px)] z-[3] flex items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-platinum lg:bottom-[clamp(40px,6vh,64px)] lg:right-32 lg:top-auto">
      <span className="tabular-nums"><b className="font-light text-white">{String(index + 1).padStart(2, '0')}</b> / {String(N).padStart(2, '0')}</span>
      <div className="flex">
        {heroSlides.map((s, i) => (
          <button key={s.src} aria-label={`Show image ${i + 1}`} aria-current={i === index} onClick={() => go(i)}
            className="relative h-6 w-9 focus-visible:outline focus-visible:outline-2 focus-visible:outline-platinum">
            <span className="absolute inset-x-0.5 top-[11px] h-0.5 bg-platinum/30" />
            {i < index && <span className="absolute inset-x-0.5 top-[11px] h-0.5 bg-teal" />}
            {i === index && (
              <span key={index} onAnimationEnd={next} className="absolute inset-x-0.5 top-[11px] h-0.5 origin-left bg-teal"
                style={reduce ? undefined : { animation: `heroFill ${SLIDE_MS}ms linear forwards`, animationPlayState: paused ? 'paused' : 'running' }} />
            )}
          </button>
        ))}
      </div>
      <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} className="min-h-8 px-1 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-platinum">
        {paused ? 'Play' : 'Pause'}
      </button>
    </div>
  )
}
