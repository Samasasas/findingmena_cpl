'use client'

export default function Navbar() {
  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">FM</span>
          </div>
          <span className="text-xl font-bold text-gray-900">FindingMENA</span>
        </div>
        
        <div className="hidden md:flex gap-6">
          <a href="/agencies" className="text-gray-600 hover:text-gray-900 transition">Agencies</a>
          <a href="/projects" className="text-gray-600 hover:text-gray-900 transition">Projects</a>
          <a href="/blog" className="text-gray-600 hover:text-gray-900 transition">Blog</a>
        </div>

        <div className="flex gap-3">
          <a href="/login" className="text-blue-600 hover:text-blue-700 font-medium transition">Sign In</a>
          <a href="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Sign Up</a>
        </div>
      </nav>
    </header>
  )
}
