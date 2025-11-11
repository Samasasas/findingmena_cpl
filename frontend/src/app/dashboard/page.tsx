'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Dashboard</h1>
          <p className="text-gray-600 mb-8">Welcome back! Here's your activity overview.</p>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Total Projects', value: '12', icon: '📁' },
              { label: 'Active Bids', value: '5', icon: '🎯' },
              { label: 'Messages', value: '3', icon: '💬' },
              { label: 'Profile Views', value: '156', icon: '👁️' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <p className="text-gray-600 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Projects</h2>
              <div className="space-y-4">
                {[
                  { name: 'E-Commerce Platform', status: 'In Progress', date: '2 days ago' },
                  { name: 'Mobile App Design', status: 'Completed', date: '1 week ago' },
                  { name: 'Website Redesign', status: 'Open', date: '3 days ago' },
                ].map((project, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">{project.name}</p>
                      <p className="text-sm text-gray-600">{project.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.status === 'In Progress'
                        ? 'bg-blue-100 text-blue-700'
                        : project.status === 'Completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <a
                  href="/projects/new"
                  className="block w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Post Project
                </a>
                <a
                  href="/agencies"
                  className="block w-full border-2 border-blue-600 text-blue-600 text-center py-2 rounded-lg hover:bg-blue-50 transition font-medium"
                >
                  Browse Agencies
                </a>
                <a
                  href="#"
                  className="block w-full border-2 border-gray-300 text-gray-900 text-center py-2 rounded-lg hover:bg-gray-50 transition font-medium"
                >
                  View Messages
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
