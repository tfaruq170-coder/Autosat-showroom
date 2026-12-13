import { motion } from 'framer-motion'
const ease = [0.22, 1, 0.36, 1] as const
export default function Loader() {
  return (
    <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}>
      <motion.img src="/images/logo-full.png" alt="AutoSat. Satisfying automobile desire." className="w-[min(78vw,420px)]"
        initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }} animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }} transition={{ duration: 1.3, ease }} />
    </motion.div>
  )
}
