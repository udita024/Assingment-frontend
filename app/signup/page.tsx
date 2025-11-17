'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'student',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle signup logic
    alert('Account created successfully!')
  }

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

        <h1 className="text-3xl font-bold text-center mb-2 gradient-text">Join AssignHub</h1>
        <p className="text-center text-foreground/70 mb-8">Create your account in seconds</p>

        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
          {/* User Type */}
          <div>
            <label className="block text-sm font-medium mb-2">I am a:</label>
            <div className="flex gap-3">
              {['student', 'professional'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, userType: type })}
                  className={`flex-1 px-4 py-2 rounded-lg border-2 transition-all font-medium ${
                    formData.userType === type
                      ? 'border-accent bg-accent/10 text-primary'
                      : 'border-border/50 hover:border-primary/50'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-input border-2 border-border/50 rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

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

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium mb-2">Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="w-full px-4 py-3 bg-input border-2 border-border/50 rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Terms */}
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="w-4 h-4 rounded border-2 border-border/50 mt-0.5" />
            <span>
              I agree to the{' '}
              <Link href="#" className="text-primary hover:text-accent">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="#" className="text-primary hover:text-accent">
                Privacy Policy
              </Link>
            </span>
          </label>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full px-4 py-3 bg-gradient-to-r from-primary to-accent text-background rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all font-bold"
          >
            Create Account
          </button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-card text-foreground/70">Or sign up with</span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="px-4 py-3 border-2 border-border/50 rounded-lg hover:bg-card/50 transition-colors font-medium text-sm"
            >
              Google
            </button>
            <button
              type="button"
              className="px-4 py-3 border-2 border-border/50 rounded-lg hover:bg-card/50 transition-colors font-medium text-sm"
            >
              GitHub
            </button>
          </div>
        </form>

        {/* Login Link */}
        <p className="text-center mt-6 text-foreground/70">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:text-accent transition-colors font-bold">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
