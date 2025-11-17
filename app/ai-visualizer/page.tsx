'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { motion } from 'framer-motion'

export default function AIVisualizerPage() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      title: 'Analysis',
      description: 'AI analyzes assignment requirements and creates optimized structure',
      details: ['Parse requirements', 'Identify key points', 'Create outline'],
    },
    {
      title: 'Research',
      description: 'Gathers relevant sources and academic materials',
      details: ['Source collection', 'Content indexing', 'Relevance scoring'],
    },
    {
      title: 'Generation',
      description: 'Generates high-quality content using advanced language models',
      details: ['Content synthesis', 'Quality assurance', 'Format compliance'],
    },
    {
      title: 'Review',
      description: 'Expert review panel ensures quality and originality',
      details: ['Plagiarism check', 'Expert review', 'Final polish'],
    },
    {
      title: 'Delivery',
      description: 'Final package prepared and delivered to your account',
      details: ['Package creation', 'Final check', 'Delivery notification'],
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-4 gradient-text text-center"
        >
          AI Assignment Walkthrough
        </motion.h1>
        <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
          Visualize how our AI processes your assignment step by step
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar - Steps Timeline */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-40">
              <h2 className="text-lg font-bold mb-6 gradient-text">Process Steps</h2>

              <div className="space-y-4">
                {steps.map((step, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    whileHover={{ x: 4 }}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      i === activeStep
                        ? 'border-accent bg-accent/10 border-l-4'
                        : 'border-border/50 hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        i === activeStep
                          ? 'bg-gradient-to-r from-primary to-accent text-background'
                          : 'bg-card border border-border'
                      }`}>
                        {i + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{step.title}</p>
                        <p className="text-xs text-foreground/50 mt-1">{step.description}</p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Canvas */}
          <div className="lg:col-span-2">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card p-12 border-2 border-accent/30 min-h-96 flex flex-col justify-between"
            >
              <div>
                <motion.div
                  animate={{ float: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/50 to-accent/50 mx-auto mb-8 neon-glow flex items-center justify-center"
                >
                  <span className="text-4xl">✨</span>
                </motion.div>

                <h2 className="text-3xl font-bold mb-4 gradient-text text-center">{steps[activeStep].title}</h2>
                <p className="text-center text-foreground/80 mb-8">{steps[activeStep].description}</p>

                {/* Sub-steps */}
                <div className="space-y-3">
                  {steps[activeStep].details.map((detail, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 p-3 bg-card/50 rounded-lg border border-border/50"
                    >
                      <div className="w-6 h-6 rounded-full bg-primary/30 flex items-center justify-center">
                        <motion.span
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ delay: i * 0.1, duration: 2, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-primary"
                        />
                      </div>
                      <span className="text-sm font-medium">{detail}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="mt-8">
                <div className="h-2 bg-card rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
                <p className="text-sm text-foreground/60 mt-2 text-center">
                  Step {activeStep + 1} of {steps.length}
                </p>
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="flex-1 px-6 py-3 border border-border/50 rounded-lg text-foreground hover:bg-card/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                ← Previous
              </button>
              <button
                onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                disabled={activeStep === steps.length - 1}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-accent text-background rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
