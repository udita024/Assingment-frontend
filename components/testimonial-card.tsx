'use client'

import { motion } from 'framer-motion'

interface TestimonialCardProps {
  name: string
  role: string
  text: string
  avatar: string
  index: number
}

export function TestimonialCard({ name, role, text, avatar, index }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg font-bold">
          {avatar}
        </div>
        <div>
          <p className="font-bold text-sm text-primary">{name}</p>
          <p className="text-xs text-foreground/60">{role}</p>
        </div>
      </div>
      <p className="text-sm text-foreground/80 italic">"{text}"</p>
    </motion.div>
  )
}
