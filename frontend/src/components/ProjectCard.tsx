'use client'

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  timeline: string;
  clientName: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}

export default function ProjectCard({
  id,
  title,
  description,
  category,
  budget,
  timeline,
  clientName,
  status,
}: ProjectCardProps) {
  const statusColors: Record<string, string> = {
    OPEN: 'bg-green-100 text-green-700',
    IN_PROGRESS: 'bg-blue-100 text-blue-700',
    COMPLETED: 'bg-gray-100 text-gray-700',
    CANCELLED: 'bg-red-100 text-red-700',
  }

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-bold text-gray-900 flex-1">{title}</h3>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ml-2 ${statusColors[status] || 'bg-gray-100'}`}>
            {status}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div>
            <p className="text-gray-500">Category</p>
            <p className="font-semibold text-gray-900">{category}</p>
          </div>
          <div>
            <p className="text-gray-500">Budget</p>
            <p className="font-semibold text-gray-900">${budget.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-gray-500">Timeline</p>
            <p className="font-semibold text-gray-900">{timeline}</p>
          </div>
          <div>
            <p className="text-gray-500">Client</p>
            <p className="font-semibold text-gray-900">{clientName}</p>
          </div>
        </div>

        <a
          href={`/projects/${id}`}
          className="inline-block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
        >
          View Details
        </a>
      </div>
    </div>
  )
}
