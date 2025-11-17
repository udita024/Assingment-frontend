'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { motion } from 'framer-motion'

export default function OrderFormPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    assignmentType: '',
    subject: '',
    description: '',
    format: 'A4',
    deadline: '',
    pages: 5,
    outputStyle: 'academic',
  })

  const steps = ['Assignment Type', 'Details', 'Format & Deadline', 'Review & Price']

  const calculatePrice = () => {
    let basePrice = 25
    const pagePrice = 5
    const formatMultiplier = { 'A4': 1, 'Digital': 1.2, 'Coding': 1.8 }[formData.format] || 1
    const urgencyMultiplier = formData.deadline === '24h' ? 2 : formData.deadline === '3days' ? 1.3 : 1

    return Math.round(basePrice + (formData.pages * pagePrice * formatMultiplier * urgencyMultiplier))
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-8">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center flex-1">
                <motion.div
                  animate={{
                    scale: i === currentStep ? 1.2 : 1,
                    backgroundColor: i <= currentStep ? 'rgb(var(--color-primary))' : 'rgb(var(--color-card))',
                  }}
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold mb-2 border border-border/50"
                >
                  {i + 1}
                </motion.div>
                <p className="text-sm text-foreground/70 text-center">{step}</p>
              </div>
            ))}
          </div>

          <div className="h-1 bg-card rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              className="h-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-8"
            >
              {currentStep === 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 gradient-text">What type of assignment?</h2>
                  <div className="space-y-4">
                    {['Essay', 'Research Paper', 'Lab Report', 'Coding Project', 'Presentation'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setFormData({ ...formData, assignmentType: type })}
                        className={`w-full p-4 border-2 rounded-lg text-left transition-all font-medium ${
                          formData.assignmentType === type
                            ? 'border-accent bg-accent/10 text-primary'
                            : 'border-border/50 hover:border-primary/50'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 gradient-text">Tell us more</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Subject</label>
                      <input
                        type="text"
                        placeholder="e.g., Computer Science, Biology..."
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 bg-input border border-border/50 rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Description</label>
                      <textarea
                        placeholder="Describe your assignment requirements..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-3 bg-input border border-border/50 rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Number of Pages: {formData.pages}</label>
                      <input
                        type="range"
                        min="1"
                        max="50"
                        value={formData.pages}
                        onChange={(e) => setFormData({ ...formData, pages: parseInt(e.target.value) })}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 gradient-text">Format & Deadline</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-3">Format</label>
                      <div className="grid grid-cols-3 gap-3">
                        {['A4', 'Digital', 'Coding'].map((fmt) => (
                          <button
                            key={fmt}
                            onClick={() => setFormData({ ...formData, format: fmt })}
                            className={`p-3 border-2 rounded-lg transition-all ${
                              formData.format === fmt
                                ? 'border-primary bg-primary/10 text-primary font-bold'
                                : 'border-border/50'
                            }`}
                          >
                            {fmt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-3">Deadline</label>
                      <div className="grid grid-cols-3 gap-3">
                        {['24h', '3days', '1week'].map((deadline) => (
                          <button
                            key={deadline}
                            onClick={() => setFormData({ ...formData, deadline })}
                            className={`p-3 border-2 rounded-lg transition-all ${
                              formData.deadline === deadline
                                ? 'border-primary bg-primary/10 text-primary font-bold'
                                : 'border-border/50'
                            }`}
                          >
                            {deadline === '24h' ? '24 Hours' : deadline === '3days' ? '3 Days' : '1 Week'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-3">Output Style</label>
                      <select
                        value={formData.outputStyle}
                        onChange={(e) => setFormData({ ...formData, outputStyle: e.target.value })}
                        className="w-full px-4 py-3 bg-input border border-border/50 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option>Academic</option>
                        <option>Professional</option>
                        <option>Creative</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 gradient-text">Review Your Order</h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between pb-3 border-b border-border/50">
                      <span className="text-foreground/70">Assignment Type:</span>
                      <span className="font-medium">{formData.assignmentType}</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b border-border/50">
                      <span className="text-foreground/70">Subject:</span>
                      <span className="font-medium">{formData.subject}</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b border-border/50">
                      <span className="text-foreground/70">Pages:</span>
                      <span className="font-medium">{formData.pages}</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b border-border/50">
                      <span className="text-foreground/70">Format:</span>
                      <span className="font-medium">{formData.format}</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b border-border/50">
                      <span className="text-foreground/70">Deadline:</span>
                      <span className="font-medium">{formData.deadline}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="flex-1 px-6 py-3 border border-border/50 rounded-lg text-foreground hover:bg-card/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  Back
                </button>
                <button
                  onClick={() => currentStep < steps.length - 1 ? setCurrentStep(currentStep + 1) : alert('Order submitted!')}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-accent text-background rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all font-bold"
                >
                  {currentStep === steps.length - 1 ? 'Submit Order' : 'Next'}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Price Calculator Sidebar */}
          <div className="lg:sticky lg:top-32 h-fit">
            <motion.div
              className="glass-card p-6 border-2 border-accent/30"
            >
              <h3 className="text-lg font-bold mb-6 gradient-text">Price Calculator</h3>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between pb-2 border-b border-border/50">
                  <span className="text-foreground/70">Base Price:</span>
                  <span>$25</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/50">
                  <span className="text-foreground/70">Pages ({formData.pages} × $5):</span>
                  <span>${formData.pages * 5}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/50">
                  <span className="text-foreground/70">Format Multiplier:</span>
                  <span>×{formData.format === 'A4' ? '1.0' : formData.format === 'Digital' ? '1.2' : '1.8'}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/50">
                  <span className="text-foreground/70">Urgency:</span>
                  <span>{formData.deadline === '24h' ? '×2.0' : formData.deadline === '3days' ? '×1.3' : '×1.0'}</span>
                </div>
              </div>

              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-gradient-to-r from-primary/20 to-accent/20 border-2 border-accent/50 rounded-lg p-4 text-center"
              >
                <p className="text-sm text-foreground/70 mb-1">Total Price</p>
                <p className="text-4xl font-bold text-primary">${calculatePrice()}</p>
              </motion.div>

              <button className="w-full mt-6 px-4 py-3 bg-gradient-to-r from-primary to-accent text-background rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all font-bold">
                Proceed to Payment
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
