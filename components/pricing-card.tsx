'use client'

import { motion } from 'framer-motion'

interface PricingCardProps {
  plan: string
  price: string
  features: string[]
  popular?: boolean
  index: number
}

export function PricingCard({ plan, price, features, popular, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className={`relative rounded-2xl p-8 transition-all ${
        popular 
          ? 'glass-card border-2 border-accent/50 neon-glow' 
          : 'glass-card'
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-accent rounded-full text-xs font-bold text-background">
          MOST POPULAR
        </div>
      )}
      
      <h3 className="text-xl font-bold mb-2 gradient-text">{plan}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold text-foreground">${price}</span>
        <span className="text-foreground/50 text-sm">/order</span>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
            <span className="w-2 h-2 rounded-full bg-primary" />
            {feature}
          </li>
        ))}
      </ul>

      <button className={`w-full py-2 rounded-lg font-bold transition-all ${
        popular
          ? 'bg-gradient-to-r from-primary to-accent text-background neon-glow hover:shadow-xl hover:shadow-primary/30'
          : 'border border-border/50 text-foreground hover:bg-card/50'
      }`}>
        Choose Plan
      </button>
    </motion.div>
  )
}
