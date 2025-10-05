import { notFound } from 'next/navigation'
import Link from 'next/link'
import { klimatiltakData } from '@/lib/klimatiltak-data'

interface KlimatiltakDetailPageProps {
  params: {
    id: string
  }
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

const difficultyColors = {
  lett: 'bg-green-100 text-green-800',
  middels: 'bg-yellow-100 text-yellow-800',
  vanskelig: 'bg-red-100 text-red-800'
}

export default function KlimatiltakDetailPage({ params }: KlimatiltakDetailPageProps) {
  const klimatiltak = klimatiltakData.find(item => item.id === params.id)
  
  if (!klimatiltak) {
    notFound()
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <Link 
          href="/klimatiltak"
          className="inline-flex items-center text-green-600 hover:text-green-700 mb-8 transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Tilbake til klimatiltak
        </Link>

        {/* Hero image */}
        <div className="h-64 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center mb-8">
          <div className="text-white text-center">
            <div className="text-6xl mb-4">🌱</div>
            <div className="text-lg opacity-90">Bilde kommer</div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-3 mb-6">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[klimatiltak.category]}`}>
            {klimatiltak.category}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${impactColors[klimatiltak.impact]}`}>
            {klimatiltak.impact} påvirkning
          </span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[klimatiltak.difficulty]}`}>
            {klimatiltak.difficulty} å gjennomføre
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-6 text-gray-900">
          {klimatiltak.title}
        </h1>

        {/* Description */}
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            {klimatiltak.description}
          </p>

          {/* Additional content based on category */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Hvorfor er dette viktig?
            </h2>
            <p className="text-gray-700 mb-4">
              Dette tiltaket kan bidra til å redusere klimagassutslipp og skape en mer bærekraftig fremtid. 
              Hver lille handling teller, og sammen kan vi gjøre en stor forskjell.
            </p>
            
            <h3 className="text-xl font-semibold mb-3 text-gray-900">
              Praktiske tips:
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Start i det små og bygg opp vaner gradvis</li>
              <li>Involver familie og venner for å skape motivasjon</li>
              <li>Mål fremgangen din for å se forbedringer</li>
              <li>Feir små seire underveis</li>
            </ul>
          </div>
        </div>

        {/* Call to action */}
        <div className="mt-12 text-center">
          <Link 
            href="/klimakalkulator"
            className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Beregn ditt klimaavtrykk
          </Link>
        </div>
      </div>
    </div>
  )
}
