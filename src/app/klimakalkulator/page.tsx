'use client'

import { useState } from 'react'
import { useKlimakalkulatorData } from '@/lib/useKlimakalkulatorData'
import { beregnCO2Utslipp } from '@/lib/klimakalkulator-beregning'
import { norskGjennomsnitt } from '@/lib/klimakalkulator-data'
import TransportForm from '@/components/klimakalkulator/TransportForm'
import MatForm from '@/components/klimakalkulator/MatForm'
import BoligForm from '@/components/klimakalkulator/BoligForm'
import ForbrukForm from '@/components/klimakalkulator/ForbrukForm'
import ResultaterView from '@/components/klimakalkulator/ResultaterView'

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
          <p className="mt-4 text-white">Laster klimakalkulator...</p>
        </div>
      </div>
    )
  }

  const beregning = beregnCO2Utslipp(data)

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-4 text-blue-700">
          🧮 Klimakalkulator
        </h1>
        <p className="text-base sm:text-lg text-center text-white mb-6 sm:mb-8 px-4 font-medium">
          Beregn ditt klimaavtrykk og sammenlign med gjennomsnittet
        </p>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-white">Fremgang</span>
            <span className="text-sm text-white">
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
        <div className="flex flex-wrap justify-center gap-2 mb-6 sm:mb-8">
          {sections.map((section) => (
            <button
              key={section.key}
              onClick={() => setActiveSection(section.key)}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1 sm:gap-2 text-sm sm:text-base ${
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
            <BoligForm data={data.bolig} onChange={updateBolig} />
          )}
          {activeSection === 'forbruk' && (
            <ForbrukForm data={data.forbruk} onChange={updateForbruk} />
          )}
          {activeSection === 'resultater' && (
            <ResultaterView
              beregning={beregning}
              onReset={() => {
                resetData()
                setActiveSection('transport')
              }}
            />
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
