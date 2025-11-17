'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Order', href: '/order' },
  { name: 'Tracking', href: '/tracking' },
  { name: 'Dashboard', href: '/dashboard' },
]

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-border/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent neon-glow" />
            <span className="font-bold text-lg gradient-text">AssignHub</span>
          </Link>

          <div className="hidden md:flex gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex gap-3">
            <button className="px-4 py-2 text-sm font-medium rounded-lg border border-border/50 text-foreground hover:bg-card/50 transition-colors">
              Sign In
            </button>
            <button className="px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-primary to-accent text-background font-bold neon-glow hover:shadow-xl hover:shadow-primary/30 transition-all">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
