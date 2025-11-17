'use client'

import { Navbar } from '@/components/navbar'
import { motion } from 'framer-motion'

export default function UserDashboard() {
  const stats = [
    { label: 'Total Orders', value: '12', icon: '📊' },
    { label: 'Completed', value: '10', icon: '✅' },
    { label: 'In Progress', value: '2', icon: '⏳' },
    { label: 'Total Spent', value: '$485', icon: '💰' },
  ]

  const previousOrders = [
    { id: 1, title: 'Python Assignment', date: 'Nov 15', status: 'Delivered', rating: 5 },
    { id: 2, title: 'Biology Essay', date: 'Nov 10', status: 'Delivered', rating: 5 },
    { id: 3, title: 'History Report', date: 'Nov 5', status: 'Delivered', rating: 4 },
  ]

  const aiSuggestions = [
    { topic: 'Quantum Computing', confidence: 92, icon: '🔬' },
    { topic: 'Climate Change Solutions', confidence: 88, icon: '🌍' },
    { topic: 'Artificial Intelligence', confidence: 85, icon: '🤖' },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Welcome back, Sarah!</h1>
          <p className="text-foreground/70">Here's your assignment overview</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-6 text-center"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <p className="text-foreground/70 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold gradient-text">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Previous Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 glass-card p-8"
          >
            <h2 className="text-2xl font-bold mb-6 gradient-text">Recent Orders</h2>

            <div className="space-y-4">
              {previousOrders.map((order, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="flex items-center justify-between p-4 border border-border/50 rounded-lg hover:border-primary/50 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-bold text-primary">{order.title}</p>
                    <p className="text-sm text-foreground/60">{order.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm px-3 py-1 rounded-full bg-green-500/20 text-green-400">
                      {order.status}
                    </span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, j) => (
                        <span
                          key={j}
                          className={`text-lg ${j < order.rating ? '⭐' : '☆'}`}
                        >
                          {j < order.rating ? '★' : '☆'}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="w-full mt-6 px-4 py-2 border border-border/50 rounded-lg text-foreground hover:bg-card/50 transition-colors font-medium">
              View All Orders
            </button>
          </motion.div>

          {/* AI Suggestions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8"
          >
            <h2 className="text-2xl font-bold mb-6 gradient-text">AI Suggestions</h2>

            <div className="space-y-4">
              {aiSuggestions.map((suggestion, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="p-4 bg-card/50 border border-primary/20 rounded-lg hover:border-primary/50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-2xl">{suggestion.icon}</span>
                    <span className="text-xs font-bold text-primary">{suggestion.confidence}%</span>
                  </div>
                  <p className="font-medium text-sm mb-2">{suggestion.topic}</p>
                  <div className="h-1 bg-card rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${suggestion.confidence}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="w-full mt-6 px-4 py-2 bg-primary/20 border border-primary/50 rounded-lg text-primary hover:bg-primary/30 transition-colors text-sm font-medium">
              Get More Suggestions
            </button>
          </motion.div>
        </div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 glass-card p-8"
        >
          <h2 className="text-2xl font-bold mb-6 gradient-text">Payment Methods</h2>

          <div className="grid md:grid-cols-3 gap-4">
            {['Visa •••• 4242', 'Mastercard •••• 8282', '+ Add Payment Method'].map((method, i) => (
              <button
                key={i}
                className="p-4 border-2 border-border/50 rounded-lg text-left hover:border-primary/50 transition-colors font-medium"
              >
                {method}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
