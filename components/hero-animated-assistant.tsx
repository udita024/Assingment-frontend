'use client'

import { motion } from 'framer-motion'

export function HeroAnimatedAssistant() {
  return (
    <motion.div 
      className="relative w-32 h-32 mx-auto mb-8"
      animate={{ float: [0, 20, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
    >
      {/* Outer glow ring */}
      <motion.div 
        className="absolute inset-0 rounded-full border-2 border-primary/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Middle glow ring */}
      <motion.div 
        className="absolute inset-2 rounded-full border border-accent/50"
        animate={{ rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      {/* Inner circle */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary/80 to-accent/80 flex items-center justify-center neon-glow">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-3xl"
        >
          ✨
        </motion.div>
      </div>

      {/* Floating particles */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/60"
          animate={{
            x: [0, Math.cos((i / 4) * Math.PI * 2) * 50],
            y: [0, Math.sin((i / 4) * Math.PI * 2) * 50],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.3,
          }}
          style={{
            left: '50%',
            top: '50%',
            marginLeft: '-4px',
            marginTop: '-4px',
          }}
        />
      ))}
    </motion.div>
  )
}
