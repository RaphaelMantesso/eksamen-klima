'use client'

import { useState } from 'react'
import { useKlimakalkulatorData } from '@/lib/useKlimakalkulatorData'
import { beregnCO2Utslipp } from '@/lib/klimakalkulator-beregning'
import { norskGjennomsnitt } from '@/lib/klimakalkulator-data'
import TransportForm from '@/components/klimakalkulator/TransportForm'
import MatForm from '@/components/klimakalkulator/MatForm'

type Section = 'transport' | 'mat' | 'bolig' | 'forbruk' | 'resultater'

const sections = [
  { key: 'transport' as const, title: 'Transport', icon: '✈️' },
  { key: 'mat' as const, title: 'Mat', icon: '🍽️' },
  { key: 'bolig' as const, title: 'Bolig', icon: '🏠' },
  { key: 'forbruk' as const, title: 'Forbruk', icon: '🛍️' },
  { key: 'resultater' as const, title: 'Resultater', icon: '📊' }
]

export default function KlimakalkulatorPage() {
  const [activeSection, setActiveSection] = useState<Section>('transport')
  const { data, isLoaded, updateTransport, updateMat, updateBolig, updateForbruk, resetData } = useKlimakalkulatorData()

  if (!isLoaded) {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Laster klimakalkulator...</p>
        </div>
      </div>
    )
  }

  const beregning = beregnCO2Utslipp(data)

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-4 text-blue-700">
          Klimakalkulator
        </h1>
        <p className="text-lg text-center text-gray-600 mb-8">
          Beregn ditt klimaavtrykk og sammenlign med gjennomsnittet
        </p>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Fremgang</span>
            <span className="text-sm text-gray-600">
              {Math.round(((sections.findIndex(s => s.key === activeSection) + 1) / sections.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((sections.findIndex(s => s.key === activeSection) + 1) / sections.length) * 100}%`
              }}
            />
          </div>
        </div>

        {/* Section navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {sections.map((section) => (
            <button
              key={section.key}
              onClick={() => setActiveSection(section.key)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                activeSection === section.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <span>{section.icon}</span>
              <span className="hidden sm:inline">{section.title}</span>
            </button>
          ))}
        </div>

        {/* Current CO2 display */}
        <div className="bg-blue-50 rounded-lg p-6 mb-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Ditt nåværende klimaavtrykk
            </h3>
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {(beregning.total / 1000).toFixed(1)} tonn CO₂
            </div>
            <div className="text-sm text-gray-600">
              per år • Norsk gjennomsnitt: {(norskGjennomsnitt.total / 1000).toFixed(1)} tonn
            </div>
          </div>
        </div>

        {/* Form content */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          {activeSection === 'transport' && (
            <TransportForm data={data.transport} onChange={updateTransport} />
          )}
          {activeSection === 'mat' && (
            <MatForm data={data.mat} onChange={updateMat} />
          )}
          {activeSection === 'bolig' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🏠</div>
              <h3 className="text-xl font-semibold mb-2">Bolig-seksjonen</h3>
              <p className="text-gray-600">Kommer i neste commit...</p>
            </div>
          )}
          {activeSection === 'forbruk' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛍️</div>
              <h3 className="text-xl font-semibold mb-2">Forbruk-seksjonen</h3>
              <p className="text-gray-600">Kommer i neste commit...</p>
            </div>
          )}
          {activeSection === 'resultater' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Resultater</h3>
              <p className="text-gray-600">Kommer i neste commit...</p>
            </div>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between">
          <button
            onClick={() => {
              const currentIndex = sections.findIndex(s => s.key === activeSection)
              if (currentIndex > 0) {
                setActiveSection(sections[currentIndex - 1].key)
              }
            }}
            disabled={activeSection === 'transport'}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            ← Forrige
          </button>

          <button
            onClick={() => {
              const currentIndex = sections.findIndex(s => s.key === activeSection)
              if (currentIndex < sections.length - 1) {
                setActiveSection(sections[currentIndex + 1].key)
              }
            }}
            disabled={activeSection === 'resultater'}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Neste →
          </button>
        </div>
      </div>
    </div>
  )
}
