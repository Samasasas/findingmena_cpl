'use client'

interface AgencyCardProps {
  id: string;
  name: string;
  logo?: string;
  description?: string;
  location: string;
  rating: number;
  reviewCount: number;
  categories?: string[];
}

export default function AgencyCard({
  id,
  name,
  logo,
  description,
  location,
  rating,
  reviewCount,
  categories = [],
}: AgencyCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
      {logo && (
        <div className="h-32 bg-gradient-to-r from-blue-400 to-blue-600 relative">
          <img src={logo} alt={name} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2">{name}</h3>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <span className="text-yellow-400">★</span>
            <span className="font-semibold text-gray-900">{rating.toFixed(1)}</span>
            <span className="text-gray-500 text-sm">({reviewCount} reviews)</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>

        <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <span>📍</span>
          <span>{location}</span>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.slice(0, 2).map((cat) => (
              <span key={cat} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                {cat}
              </span>
            ))}
            {categories.length > 2 && (
              <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                +{categories.length - 2}
              </span>
            )}
          </div>
        )}

        <a
          href={`/agencies/${id}`}
          className="inline-block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
        >
          View Profile
        </a>
      </div>
    </div>
  )
}
