import React from 'react'
import { motion } from 'framer-motion'

export default function SectionTag({ children, color = 'purple' }) {
  const colors = {
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    gold: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    green: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  }

  return (
    <motion.span
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border ${colors[color]}`}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${color === 'purple' ? 'bg-purple-400' : color === 'gold' ? 'bg-yellow-400' : color === 'blue' ? 'bg-blue-400' : 'bg-emerald-400'}`} />
      {children}
    </motion.span>
  )
}
