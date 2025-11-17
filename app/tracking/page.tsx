'use client'

import { Navbar } from '@/components/navbar'
import { motion } from 'framer-motion'

export default function OrderTrackingPage() {
  const orders = [
    {
      id: 'ORD-001',
      title: 'Advanced Python Project',
      status: 'delivered',
      progress: 100,
      timeline: [
        { status: 'Received', completed: true, date: 'Nov 15' },
        { status: 'Assigned', completed: true, date: 'Nov 15' },
        { status: 'Preparing', completed: true, date: 'Nov 16' },
        { status: 'Reviewing', completed: true, date: 'Nov 17' },
        { status: 'Delivered', completed: true, date: 'Nov 17' },
      ],
    },
    {
      id: 'ORD-002',
      title: 'Biology Research Paper',
      status: 'reviewing',
      progress: 75,
      timeline: [
        { status: 'Received', completed: true, date: 'Nov 16' },
        { status: 'Assigned', completed: true, date: 'Nov 16' },
        { status: 'Preparing', completed: true, date: 'Nov 17' },
        { status: 'Reviewing', completed: false, date: 'In Progress' },
        { status: 'Delivering', completed: false, date: 'Pending' },
      ],
    },
    {
      id: 'ORD-003',
      title: 'Economics Essay',
      status: 'preparing',
      progress: 45,
      timeline: [
        { status: 'Received', completed: true, date: 'Nov 17' },
        { status: 'Assigned', completed: true, date: 'Nov 17' },
        { status: 'Preparing', completed: false, date: 'In Progress' },
        { status: 'Reviewing', completed: false, date: 'Pending' },
        { status: 'Delivering', completed: false, date: 'Pending' },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-4 gradient-text"
        >
          Order Tracking
        </motion.h1>
        <p className="text-foreground/70 mb-12">Monitor your assignments in real-time</p>

        <div className="space-y-8">
          {orders.map((order, orderIndex) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: orderIndex * 0.1 }}
              className="glass-card p-8"
            >
              {/* Order Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-primary">{order.title}</h3>
                  <p className="text-sm text-foreground/60">{order.id}</p>
                </div>
                <div className="text-right">
                  <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                    order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                    order.status === 'reviewing' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm font-bold text-primary">{order.progress}%</span>
                </div>
                <div className="h-2 bg-card rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${order.progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
              </div>

              {/* Timeline */}
              <div className="relative">
                <div className="flex justify-between">
                  {order.timeline.map((item, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center">
                      {/* Circle */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 border-2 ${
                          item.completed
                            ? 'bg-gradient-to-br from-primary to-accent border-accent text-background font-bold'
                            : 'border-border/50 bg-card'
                        }`}
                      >
                        {item.completed ? '✓' : i + 1}
                      </motion.div>

                      {/* Label */}
                      <div className="text-center">
                        <p className={`text-xs font-bold ${item.completed ? 'text-primary' : 'text-foreground/60'}`}>
                          {item.status}
                        </p>
                        <p className="text-xs text-foreground/50 mt-1">{item.date}</p>
                      </div>

                      {/* Connector Line */}
                      {i < order.timeline.length - 1 && (
                        <div className={`absolute top-5 w-full h-0.5 ${
                          order.timeline[i + 1].completed ? 'bg-gradient-to-r from-primary to-accent' : 'bg-border/50'
                        }`}
                          style={{
                            left: `calc(${(i / (order.timeline.length - 1)) * 100}% + 20px)`,
                            width: `calc(${(1 / (order.timeline.length - 1)) * 100}% - 40px)`,
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8 pt-8 border-t border-border/50">
                <button className="flex-1 px-4 py-2 border border-border/50 rounded-lg text-foreground hover:bg-card/50 transition-colors text-sm font-medium">
                  View Details
                </button>
                <button className="flex-1 px-4 py-2 bg-primary/20 border border-primary/50 rounded-lg text-primary hover:bg-primary/30 transition-colors text-sm font-medium">
                  Contact Support
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
