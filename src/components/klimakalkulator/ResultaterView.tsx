import { CO2Beregning, norskGjennomsnitt } from '@/lib/klimakalkulator-data'
import { beregnProsentAvGjennomsnitt, getKategoriTekst } from '@/lib/klimakalkulator-beregning'

interface ResultaterViewProps {
  beregning: CO2Beregning
  onReset: () => void
}

export default function ResultaterView({ beregning, onReset }: ResultaterViewProps) {
  const totalProsent = beregnProsentAvGjennomsnitt(beregning.total, norskGjennomsnitt.total)
  const kategori = getKategoriTekst(totalProsent)

  const kategorier = [
    { key: 'transport', label: 'Transport', icon: '✈️', color: 'bg-blue-500' },
    { key: 'mat', label: 'Mat', icon: '🍽️', color: 'bg-green-500' },
    { key: 'bolig', label: 'Bolig', icon: '🏠', color: 'bg-orange-500' },
    { key: 'forbruk', label: 'Forbruk', icon: '🛍️', color: 'bg-purple-500' }
  ]

  const maxValue = Math.max(beregning.transport, beregning.mat, beregning.bolig, beregning.forbruk)

  return (
    <div className="space-y-8">
      <div className="flex items-center mb-6">
        <div className="text-3xl mr-4">📊</div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Dine resultater</h3>
          <p className="text-gray-900">Sammenligning med norsk gjennomsnitt</p>
        </div>
      </div>

      {/* Hovedresultat */}
      <div className={`p-6 rounded-lg border-2 ${
        totalProsent <= 100 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
      }`}>
        <div className="text-center">
          <div className="text-4xl font-bold mb-2 text-gray-900">
            {(beregning.total / 1000).toFixed(1)} tonn CO₂
          </div>
          <div className="text-lg text-gray-900 mb-2">per år</div>
          <div className={`text-lg font-semibold ${kategori.farge}`}>
            {kategori.tekst}
          </div>
          <div className="text-sm text-gray-900 mt-2">
            {totalProsent}% av norsk gjennomsnitt ({(norskGjennomsnitt.total / 1000).toFixed(1)} tonn)
          </div>
        </div>
      </div>

      {/* Detaljert fordeling */}
      <div className="bg-white rounded-lg p-6 border">
        <h4 className="text-lg font-semibold mb-4 text-gray-900">Fordeling per kategori</h4>
        
        <div className="space-y-4">
          {kategorier.map((kategori) => {
            const verdi = beregning[kategori.key as keyof CO2Beregning] as number
            const gjennomsnitt = norskGjennomsnitt[kategori.key as keyof typeof norskGjennomsnitt]
            const prosent = beregnProsentAvGjennomsnitt(verdi, gjennomsnitt)
            const bredde = (verdi / maxValue) * 100

            return (
              <div key={kategori.key} className="relative">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <span className="text-lg mr-2">{kategori.icon}</span>
                    <span className="text-sm font-medium text-gray-800">{kategori.label}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900">
                      {(verdi / 1000).toFixed(1)} tonn
                    </div>
                    <div className="text-xs text-gray-600">
                      {prosent}% av snitt
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className={`h-4 rounded-full transition-all duration-1000 ease-out ${kategori.color}`}
                      style={{ width: `${bredde}%` }}
                    />
                  </div>
                  
                  {/* Gjennomsnittslinje */}
                  <div 
                    className="absolute top-0 h-4 w-0.5 bg-gray-600"
                    style={{ left: `${(gjennomsnitt / maxValue) * 100}%` }}
                    title={`Norsk gjennomsnitt: ${(gjennomsnitt / 1000).toFixed(1)} tonn`}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center text-xs text-gray-600">
            <div className="w-0.5 h-4 bg-gray-600 mr-2"></div>
            <span>Grå linje = norsk gjennomsnitt</span>
          </div>
        </div>
      </div>

      {/* Sammenligning med andre land */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h4 className="text-lg font-semibold mb-4 text-gray-900">Globalt perspektiv</h4>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">4.8</div>
            <div className="text-gray-700">Globalt gjennomsnitt</div>
            <div className="text-xs text-gray-600">tonn CO₂ per person</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">1.9</div>
            <div className="text-gray-700">Parisavtalen mål</div>
            <div className="text-xs text-gray-600">tonn CO₂ per person</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">14.2</div>
            <div className="text-gray-700">USA gjennomsnitt</div>
            <div className="text-xs text-gray-600">tonn CO₂ per person</div>
          </div>
        </div>
      </div>

      {/* Handlingsknapper */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => {
            console.log('Reset button clicked')
            onReset()
          }}
          className="flex-1 px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-medium"
        >
          🔄 Start på nytt
        </button>
        <button
          onClick={() => window.location.href = '/klimatiltak'}
          className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          🌱 Se klimatiltak
        </button>
      </div>

      {/* Tips basert på resultater */}
      {totalProsent > 100 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-yellow-800 mb-2">
            💡 Forslag for å redusere klimaavtrykket:
          </h4>
          <ul className="text-xs text-yellow-700 space-y-1">
            {beregning.transport > norskGjennomsnitt.transport && (
              <li>• Reduser flyreiser eller velg tog/buss for kortere turer</li>
            )}
            {beregning.mat > norskGjennomsnitt.mat && (
              <li>• Spis mindre kjøtt og mer plantebasert mat</li>
            )}
            {beregning.bolig > norskGjennomsnitt.bolig && (
              <li>• Installer varmepumpe eller velg fornybar strøm</li>
            )}
            {beregning.forbruk > norskGjennomsnitt.forbruk && (
              <li>• Kjøp mindre nytt og mer brukt/gjenbrukt</li>
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
