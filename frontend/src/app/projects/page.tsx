'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ProjectCard from '@/components/ProjectCard'
import { useState } from 'react'

export default function ProjectsPage() {
  const [status, setStatus] = useState('')

  // Mock data - will be replaced with API calls
  const projects = [
    {
      id: '1',
      title: 'Build a Real Estate Marketplace',
      description: 'Need a modern real estate marketplace with advanced filtering and listings',
      category: 'Web Development',
      budget: 25000,
      timeline: '3 months',
      clientName: 'John Client',
      status: 'OPEN' as const,
    },
    {
      id: '2',
      title: 'Mobile App for Restaurant Ordering',
      description: 'iOS and Android app for online food ordering with payment integration',
      category: 'Mobile Development',
      budget: 35000,
      timeline: '4 months',
      clientName: 'Sarah Client',
      status: 'OPEN' as const,
    },
    {
      id: '3',
      title: 'E-Commerce Website Redesign',
      description: 'Modernize existing e-commerce platform with new UI/UX',
      category: 'Web Development',
      budget: 18000,
      timeline: '2 months',
      clientName: 'Tech Startup',
      status: 'IN_PROGRESS' as const,
    },
  ]

  const filteredProjects = status
    ? projects.filter((p) => p.status === status)
    : projects

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 pb-20">
        {/* Header Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">Active Projects</h1>
            <p className="text-blue-100 mb-8">Find and bid on exciting projects from clients across the MENA region</p>
            
            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => setStatus('')}
                className={`px-6 py-2 rounded-lg font-medium transition ${
                  status === ''
                    ? 'bg-white text-blue-600'
                    : 'bg-blue-500 text-white hover:bg-blue-400'
                }`}
              >
                All
              </button>
              {['OPEN', 'IN_PROGRESS'].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`px-6 py-2 rounded-lg font-medium transition ${
                    status === s
                      ? 'bg-white text-blue-600'
                      : 'bg-blue-500 text-white hover:bg-blue-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-gray-600 mb-6">Showing {filteredProjects.length} projects</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Have a project in mind?</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Post your project and connect with top agencies. Get matched with the perfect team for your needs.
            </p>
            <a
              href="/projects/new"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Post a Project
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
