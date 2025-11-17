'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' })

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-accent neon-glow flex items-center justify-center">
            <span className="text-2xl font-bold text-background">A</span>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center mb-2 gradient-text">Welcome Back</h1>
        <p className="text-center text-foreground/70 mb-8">Sign in to your AssignHub account</p>

        <form className="glass-card p-8 space-y-6">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-input border-2 border-border/50 rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 bg-input border-2 border-border/50 rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Remember & Forgot */}
          <div className="flex justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded border-2 border-border/50" />
              <span>Remember me</span>
            </label>
            <Link href="#" className="text-primary hover:text-accent transition-colors">
              Forgot password?
            </Link>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full px-4 py-3 bg-gradient-to-r from-primary to-accent text-background rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all font-bold"
          >
            Sign In
          </button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-card text-foreground/70">Or continue with</span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="px-4 py-3 border-2 border-border/50 rounded-lg hover:bg-card/50 transition-colors font-medium"
            >
              Google
            </button>
            <button
              type="button"
              className="px-4 py-3 border-2 border-border/50 rounded-lg hover:bg-card/50 transition-colors font-medium"
            >
              GitHub
            </button>
          </div>
        </form>

        {/* Sign Up Link */}
        <p className="text-center mt-6 text-foreground/70">
          Don't have an account?{' '}
          <Link href="/signup" className="text-primary hover:text-accent transition-colors font-bold">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
