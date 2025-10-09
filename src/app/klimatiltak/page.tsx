'use client'

import { useState } from 'react'
import { klimatiltakData, Klimatiltak } from '@/lib/klimatiltak-data'
import KlimatiltakCard from '@/components/KlimatiltakCard'

type FilterType = 'alle' | 'transport' | 'mat' | 'energi' | 'forbruk'

export default function KlimatiltakPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('alle')

  const filteredData = activeFilter === 'alle'
    ? klimatiltakData
    : klimatiltakData.filter(item => item.category === activeFilter)

  const filterButtons: { key: FilterType; label: string }[] = [
    { key: 'alle', label: 'Alle' },
    { key: 'transport', label: 'Transport' },
    { key: 'mat', label: 'Mat' },
    { key: 'energi', label: 'Energi' },
    { key: 'forbruk', label: 'Forbruk' }
  ]

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-green-700">
          Klimatiltak du kan ta i hverdagen
        </h1>
        <p className="text-lg text-center text-white mb-12 font-medium">
          Her finner du 10 enkle tiltak som kan gjøre en stor forskjell for miljøet
        </p>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {filterButtons.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                activeFilter === filter.key
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="text-center mb-6">
          <p className="text-gray-600">
            Viser {filteredData.length} av {klimatiltakData.length} klimatiltak
          </p>
        </div>

        {/* Grid of klimatiltak cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((klimatiltak) => (
            <KlimatiltakCard key={klimatiltak.id} klimatiltak={klimatiltak} />
          ))}
        </div>

        {/* Empty state */}
        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Ingen klimatiltak funnet
            </h3>
            <p className="text-gray-500">
              Prøv å velge en annen kategori
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
