import Link from 'next/link'
import { Klimatiltak } from '@/lib/klimatiltak-data'

interface KlimatiltakCardProps {
  klimatiltak: Klimatiltak
}

const categoryColors = {
  transport: 'bg-blue-100 text-blue-800',
  mat: 'bg-green-100 text-green-800',
  energi: 'bg-yellow-100 text-yellow-800',
  forbruk: 'bg-purple-100 text-purple-800'
}

const impactColors = {
  høy: 'bg-red-100 text-red-800',
  middels: 'bg-orange-100 text-orange-800',
  lav: 'bg-gray-100 text-gray-800'
}

const categoryEmojis = {
  transport: '🚲',
  mat: '🥗',
  energi: '💡',
  forbruk: '♻️'
}

const categoryGradients = {
  transport: 'from-blue-400 to-blue-600',
  mat: 'from-green-400 to-green-600',
  energi: 'from-yellow-400 to-orange-500',
  forbruk: 'from-purple-400 to-purple-600'
}

export default function KlimatiltakCard({ klimatiltak }: KlimatiltakCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md border hover:shadow-lg transition-shadow duration-300">
      {/* Image with category-specific emoji and gradient */}
      <div className={`h-48 bg-gradient-to-br ${categoryGradients[klimatiltak.category]} rounded-t-lg flex items-center justify-center`}>
        <div className="text-white text-center p-4">
          <div className="text-6xl mb-2">{categoryEmojis[klimatiltak.category]}</div>
          <div className="text-sm opacity-90 font-medium">{klimatiltak.category}</div>
        </div>
      </div>
      
      <div className="p-6">
        {/* Tags */}
        <div className="flex gap-2 mb-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[klimatiltak.category]}`}>
            {klimatiltak.category}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${impactColors[klimatiltak.impact]}`}>
            {klimatiltak.impact} påvirkning
          </span>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-semibold mb-3 text-gray-900">
          {klimatiltak.title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-800 mb-4 line-clamp-3">
          {klimatiltak.description}
        </p>
        
        {/* Read more link */}
        <Link 
          href={`/klimatiltak/${klimatiltak.id}`}
          className="inline-flex items-center text-green-600 hover:text-green-700 font-medium transition-colors"
        >
          Les mer
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  )
}
