export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="fixed w-full top-0 z-50 bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">FindingMENA</h1>
          <div className="flex gap-4">
            <a href="/agencies" className="text-gray-600 hover:text-gray-900">Agencies</a>
            <a href="/projects" className="text-gray-600 hover:text-gray-900">Projects</a>
            <a href="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Login</a>
          </div>
        </nav>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Connect with Top Agencies
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover award-winning agencies across the MENA region. Post projects, get matched with perfect agencies, and grow your business.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="/agencies" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 text-lg font-medium">
              Browse Agencies
            </a>
            <a href="/projects/new" className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 text-lg font-medium">
              Post a Project
            </a>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">Why Choose FindingMENA?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Verified Agencies', description: 'All agencies are verified and reviewed by our team' },
                { title: 'Smart Matching', description: 'AI-powered matching to find the perfect agency for your project' },
                { title: 'Secure Payments', description: 'Secure payment processing and escrow protection' },
              ].map((feature, idx) => (
                <div key={idx} className="p-6 bg-gray-50 rounded-lg">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2024 FindingMENA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
