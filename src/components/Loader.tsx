import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.5 }} role="status" aria-label="Loading portfolio">
      <motion.div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-violet/50 text-2xl font-extrabold"
        animate={{ boxShadow: ['0 0 0 0 rgb(139 92 246/.0)', '0 0 40px 6px rgb(139 92 246/.5)', '0 0 0 0 rgb(139 92 246/.0)'] }} transition={{ duration: 1.4, repeat: Infinity }}>
        <span className="grad-text">NK</span>
      </motion.div>
      <div className="mt-8 h-1 w-40 overflow-hidden rounded-full bg-card/10">
        <motion.div className="h-full rounded-full bg-gradient-to-r from-violet to-neon" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1, ease: 'easeInOut' }} />
      </div>
    </motion.div>
  )
}
