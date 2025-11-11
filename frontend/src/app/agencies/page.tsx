'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AgencyCard from '@/components/AgencyCard'
import { useState } from 'react'

export default function AgenciesPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [country, setCountry] = useState('')

  // Mock data - will be replaced with API calls
  const agencies = [
    {
      id: '1',
      name: 'Tech Agency One',
      description: 'Leading web development agency specializing in modern tech stack',
      location: 'Dubai',
      rating: 4.8,
      reviewCount: 24,
      categories: ['Web Development', 'Full Stack'],
    },
    {
      id: '2',
      name: 'Creative Studio',
      description: 'Award-winning design and branding agency',
      location: 'Cairo',
      rating: 4.9,
      reviewCount: 18,
      categories: ['UI/UX Design', 'Branding'],
    },
    {
      id: '3',
      name: 'Mobile Innovators',
      description: 'Expert iOS and Android app developers',
      location: 'Riyadh',
      rating: 4.6,
      reviewCount: 15,
      categories: ['Mobile Development'],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 pb-20">
        {/* Search & Filter Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-8">Find Top Agencies</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Search agencies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
              >
                <option value="">All Categories</option>
                <option value="web-dev">Web Development</option>
                <option value="mobile">Mobile Development</option>
                <option value="design">UI/UX Design</option>
              </select>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
              >
                <option value="">All Countries</option>
                <option value="uae">UAE</option>
                <option value="egypt">Egypt</option>
                <option value="saudi">Saudi Arabia</option>
              </select>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Filter
              </button>
            </div>
          </div>
        </section>

        {/* Agencies Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-gray-600 mb-6">Showing {agencies.length} agencies</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agencies.map((agency) => (
              <AgencyCard key={agency.id} {...agency} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
