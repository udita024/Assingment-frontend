'use client'

import { Navbar } from '@/components/navbar'
import { HeroAnimatedAssistant } from '@/components/hero-animated-assistant'
import { FeatureCard } from '@/components/feature-card'
import { PricingCard } from '@/components/pricing-card'
import { TestimonialCard } from '@/components/testimonial-card'
import { motion } from 'framer-motion'

export default function LandingPage() {
  const features = [
    { icon: '📝', title: 'Easy Ordering', description: 'Multi-step form with real-time price calculation' },
    { icon: '🤖', title: 'AI Powered', description: 'Intelligent assignment analysis and suggestions' },
    { icon: '📊', title: 'Live Tracking', description: 'Real-time order status with timeline updates' },
    { icon: '💳', title: 'Secure Payments', description: 'Multiple payment options with full encryption' },
    { icon: '⚡', title: 'Fast Delivery', description: 'Quick turnaround times and priority support' },
    { icon: '🎯', title: 'Quality Assured', description: 'Expert review panel before delivery' },
  ]

  const pricing = [
    {
      plan: 'Basic',
      price: '25',
      features: ['Up to 3000 words', 'Standard format', '5-day deadline', 'Email support', 'Revision included'],
    },
    {
      plan: 'Professional',
      price: '45',
      features: ['Up to 8000 words', 'Multiple formats', '3-day deadline', '24/7 support', 'Unlimited revisions'],
      popular: true,
    },
    {
      plan: 'Enterprise',
      price: '75',
      features: ['Unlimited words', 'Custom formats', '24-hour deadline', 'Priority support', 'AI consultation included'],
    },
  ]

  const testimonials = [
    { name: 'Sarah M.', role: 'Student', text: 'AssignHub saved my semester! The AI suggestions really helped improve my work.', avatar: 'SM' },
    { name: 'John D.', role: 'Educator', text: 'Impressed with the quality and attention to detail. Highly recommended!', avatar: 'JD' },
    { name: 'Emma K.', role: 'Working Professional', text: 'The tracking system is phenomenal. Always know where my order stands.', avatar: 'EK' },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center">
          <HeroAnimatedAssistant />
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-7xl font-bold mb-6 gradient-text"
          >
            Order Your Assignment
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-foreground/70 max-w-2xl mx-auto mb-8"
          >
            AI-powered platform for premium assignment ordering with real-time tracking and expert review
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-4 justify-center"
          >
            <button className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-background font-bold rounded-lg neon-glow hover:shadow-xl hover:shadow-primary/30 transition-all">
              Start Ordering
            </button>
            <button className="px-8 py-4 border border-border/50 rounded-lg text-foreground hover:bg-card/50 transition-colors font-medium">
              Watch Demo
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold mb-4 text-center gradient-text"
        >
          Why Choose AssignHub?
        </motion.h2>
        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Everything you need for premium assignment ordering in one platform
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={i} {...feature} index={i} />
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold mb-12 text-center gradient-text"
        >
          Simple, Transparent Pricing
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {pricing.map((plan, i) => (
            <PricingCard key={i} {...plan} index={i} />
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold mb-12 text-center gradient-text"
        >
          What Our Users Say
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={i} {...testimonial} index={i} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass-card p-12 border-2 border-accent/30"
        >
          <h2 className="text-4xl font-bold mb-4 gradient-text">Ready to Get Started?</h2>
          <p className="text-foreground/70 mb-8 max-w-xl mx-auto">
            Join thousands of students and professionals using AssignHub for their assignment needs
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-background font-bold rounded-lg neon-glow hover:shadow-xl hover:shadow-primary/30 transition-all">
            Order Now
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-4 sm:px-6 lg:px-8 text-center text-foreground/50 text-sm">
        <p>&copy; 2025 AssignHub. All rights reserved. Built with precision and care.</p>
      </footer>
    </div>
  )
}
