'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('assignments')

  const adminStats = [
    { label: 'Total Users', value: '1,247', trend: '+12%', icon: '👥' },
    { label: 'Pending Orders', value: '23', trend: '+5', icon: '📋' },
    { label: 'Revenue (30d)', value: '$12,453', trend: '+18%', icon: '💵' },
    { label: 'Avg Rating', value: '4.8/5', trend: '↑ 0.3', icon: '⭐' },
  ]

  const assignments = [
    { id: 'A-001', user: 'John Doe', type: 'Essay', status: 'reviewing', assigned: 'Expert A', deadline: 'Nov 18' },
    { id: 'A-002', user: 'Jane Smith', type: 'Research', status: 'preparing', assigned: 'Expert B', deadline: 'Nov 19' },
    { id: 'A-003', user: 'Bob Wilson', type: 'Coding', status: 'received', assigned: 'Unassigned', deadline: 'Nov 20' },
  ]

  const users = [
    { id: 'U-001', name: 'John Doe', email: 'john@example.com', orders: 5, status: 'active', joined: 'Oct 15' },
    { id: 'U-002', name: 'Jane Smith', email: 'jane@example.com', orders: 12, status: 'active', joined: 'Sep 20' },
    { id: 'U-003', name: 'Bob Wilson', email: 'bob@example.com', orders: 3, status: 'inactive', joined: 'Nov 01' },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Admin Dashboard</h1>
          <p className="text-foreground/70">Manage assignments, users, and platform metrics</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {adminStats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="text-4xl">{stat.icon}</div>
                <span className="text-xs font-bold text-green-400">{stat.trend}</span>
              </div>
              <p className="text-foreground/70 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-4 border-b border-border/50">
          {['assignments', 'users', 'payments', 'reports'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-4 font-medium transition-colors ${
                activeTab === tab
                  ? 'border-b-2 border-accent text-primary'
                  : 'text-foreground/70 hover:text-foreground'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8"
        >
          {activeTab === 'assignments' && (
            <div>
              <h2 className="text-2xl font-bold mb-6 gradient-text">Pending Assignments</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 px-4 font-bold">ID</th>
                      <th className="text-left py-3 px-4 font-bold">User</th>
                      <th className="text-left py-3 px-4 font-bold">Type</th>
                      <th className="text-left py-3 px-4 font-bold">Status</th>
                      <th className="text-left py-3 px-4 font-bold">Assigned To</th>
                      <th className="text-left py-3 px-4 font-bold">Deadline</th>
                      <th className="text-left py-3 px-4 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignments.map((assignment, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-border/50 hover:bg-card/50 transition-colors"
                      >
                        <td className="py-4 px-4 font-mono text-primary">{assignment.id}</td>
                        <td className="py-4 px-4">{assignment.user}</td>
                        <td className="py-4 px-4">{assignment.type}</td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            assignment.status === 'reviewing' ? 'bg-blue-500/20 text-blue-400' :
                            assignment.status === 'preparing' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {assignment.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">{assignment.assigned}</td>
                        <td className="py-4 px-4">{assignment.deadline}</td>
                        <td className="py-4 px-4">
                          <button className="text-primary hover:text-accent transition-colors text-xs font-bold">
                            Edit
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <h2 className="text-2xl font-bold mb-6 gradient-text">User Management</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 px-4 font-bold">ID</th>
                      <th className="text-left py-3 px-4 font-bold">Name</th>
                      <th className="text-left py-3 px-4 font-bold">Email</th>
                      <th className="text-left py-3 px-4 font-bold">Orders</th>
                      <th className="text-left py-3 px-4 font-bold">Status</th>
                      <th className="text-left py-3 px-4 font-bold">Joined</th>
                      <th className="text-left py-3 px-4 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-border/50 hover:bg-card/50 transition-colors"
                      >
                        <td className="py-4 px-4 font-mono text-primary">{user.id}</td>
                        <td className="py-4 px-4">{user.name}</td>
                        <td className="py-4 px-4 text-foreground/70">{user.email}</td>
                        <td className="py-4 px-4">{user.orders}</td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            user.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-foreground/70">{user.joined}</td>
                        <td className="py-4 px-4">
                          <button className="text-primary hover:text-accent transition-colors text-xs font-bold">
                            View
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="text-center py-12">
              <p className="text-foreground/70 mb-6">Payment management interface coming soon</p>
              <button className="px-6 py-3 bg-primary/20 border border-primary/50 rounded-lg text-primary hover:bg-primary/30 transition-colors font-medium">
                View Payment Details
              </button>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="text-center py-12">
              <p className="text-foreground/70 mb-6">Analytics and reports dashboard</p>
              <button className="px-6 py-3 bg-primary/20 border border-primary/50 rounded-lg text-primary hover:bg-primary/30 transition-colors font-medium">
                Generate Report
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
