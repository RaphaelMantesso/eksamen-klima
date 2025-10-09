'use client'

import { useState } from 'react'
import { klimaVerstingerData } from '@/lib/klima-verstinger-data'
import KlimaVerstingerTable from '@/components/KlimaVerstingerTable'
import KlimaVerstingerChart from '@/components/KlimaVerstingerChart'

type ViewType = 'table' | 'chart'

export default function KlimaVerstingerPage() {
  const [activeView, setActiveView] = useState<ViewType>('table')

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-red-700">
          Klima-verstinger
        </h1>
        <p className="text-lg text-center text-white mb-8 font-medium">
          De 20 landene som slipper ut mest CO₂ per person
        </p>

        {/* Info box */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
          <div className="flex items-start">
            <div className="text-red-500 text-2xl mr-4">⚠️</div>
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-2">
                Høye CO₂-utslipp per person
              </h3>
              <p className="text-red-700 text-sm">
                Disse landene har de høyeste CO₂-utslippene per innbygger i verden.
                Til sammenligning har Norge ca. 7,5 tonn CO₂ per person per år,
                mens det globale gjennomsnittet er rundt 4,8 tonn.
              </p>
            </div>
          </div>
        </div>

        {/* View toggle buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveView('table')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
              activeView === 'table'
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 6h18m-9 8h9m-9 4h9m-9-8h9m-9 4h9" />
            </svg>
            Tabell
          </button>
          <button
            onClick={() => setActiveView('chart')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
              activeView === 'chart'
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Grafisk
          </button>
        </div>

        {/* Content based on active view */}
        {activeView === 'table' ? (
          <KlimaVerstingerTable data={klimaVerstingerData} />
        ) : (
          <KlimaVerstingerChart data={klimaVerstingerData} />
        )}

        {/* Additional info */}
        <div className="mt-12 bg-gray-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-900">
            Hvorfor er dette viktig?
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-900">
            <div>
              <h4 className="font-semibold mb-2">Per capita vs. totale utslipp</h4>
              <p>
                Selv om noen land har høye utslipp per person, kan deres totale bidrag
                være lavt på grunn av liten befolkning. Store land som Kina og India
                har lavere utslipp per person, men høyere totale utslipp.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Hva kan vi lære?</h4>
              <p>
                Disse tallene viser viktigheten av både individuelle og kollektive tiltak.
                Land med høye utslipp per person har størst potensial for reduksjon
                gjennom endringer i livsstil og energisystemer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
