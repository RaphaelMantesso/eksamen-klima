import { KlimakalkulatorData } from '@/lib/klimakalkulator-data'

interface BoligFormProps {
  data: KlimakalkulatorData['bolig']
  onChange: (updates: Partial<KlimakalkulatorData['bolig']>) => void
}

export default function BoligForm({ data, onChange }: BoligFormProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <div className="text-3xl mr-4">🏠</div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Bolig og energi</h3>
          <p className="text-gray-600">Hvordan bor du?</p>
        </div>
      </div>

      {/* Boligtype */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-800 mb-3">
          Hvilken type bolig har du?
        </label>
        <div className="grid grid-cols-1 gap-2">
          {[
            { value: 'leilighet', label: 'Leilighet' },
            { value: 'rekkehus', label: 'Rekkehus/tomannsbolig' },
            { value: 'enebolig', label: 'Enebolig' }
          ].map((option) => (
            <label key={option.value} className="flex items-center">
              <input
                type="radio"
                name="boligType"
                value={option.value}
                checked={data.boligType === option.value}
                onChange={(e) => onChange({ boligType: e.target.value as any })}
                className="mr-3 text-blue-600"
              />
              <span className="text-sm font-medium text-gray-800">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Boligstørrelse */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Hvor stor er boligen din?
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="number"
            min="20"
            max="500"
            step="10"
            value={data.boligStorrelse}
            onChange={(e) => onChange({ boligStorrelse: Number(e.target.value) })}
            className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
          />
          <span className="text-sm text-gray-700">kvadratmeter</span>
        </div>
      </div>

      {/* Oppvarming */}
      <div className="bg-orange-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-800 mb-3">
          Hvordan varmer du opp boligen?
        </label>
        <div className="grid grid-cols-1 gap-2">
          {[
            { value: 'elektrisitet', label: 'Elektrisitet (panelovner/gulvvarme)' },
            { value: 'varmepumpe', label: 'Varmepumpe' },
            { value: 'ved', label: 'Ved/pellets' },
            { value: 'olje', label: 'Fyringsolje' },
            { value: 'gass', label: 'Gass' }
          ].map((option) => (
            <label key={option.value} className="flex items-center">
              <input
                type="radio"
                name="oppvarmingType"
                value={option.value}
                checked={data.oppvarmingType === option.value}
                onChange={(e) => onChange({ oppvarmingType: e.target.value as any })}
                className="mr-3 text-orange-600"
              />
              <span className="text-sm font-medium text-gray-800">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Energimerking */}
      <div className="bg-yellow-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-800 mb-3">
          Hvilken energimerking har boligen? (hvis du vet det)
        </label>
        <div className="grid grid-cols-4 gap-2">
          {[
            { value: 'A', label: 'A', color: 'bg-green-500' },
            { value: 'B', label: 'B', color: 'bg-green-400' },
            { value: 'C', label: 'C', color: 'bg-yellow-400' },
            { value: 'D', label: 'D', color: 'bg-yellow-500' },
            { value: 'E', label: 'E', color: 'bg-orange-400' },
            { value: 'F', label: 'F', color: 'bg-red-400' },
            { value: 'G', label: 'G', color: 'bg-red-500' }
          ].map((option) => (
            <label key={option.value} className="flex flex-col items-center">
              <input
                type="radio"
                name="energimerking"
                value={option.value}
                checked={data.energimerking === option.value}
                onChange={(e) => onChange({ energimerking: e.target.value as any })}
                className="mb-2 text-yellow-600"
              />
              <div className={`w-8 h-8 ${option.color} rounded flex items-center justify-center text-white font-bold text-sm`}>
                {option.label}
              </div>
            </label>
          ))}
        </div>
        <p className="text-xs text-gray-600 mt-2">
          A er best, G er dårligst. Hvis du ikke vet, velg C (gjennomsnitt).
        </p>
      </div>

      {/* Fornybar strøm */}
      <div className="bg-green-50 p-4 rounded-lg">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={data.fornybarStrom}
            onChange={(e) => onChange({ fornybarStrom: e.target.checked })}
            className="mr-3 text-green-600 focus:ring-green-500"
          />
          <div>
            <span className="text-sm font-medium text-gray-800">
              Jeg har strømavtale med 100% fornybar energi
            </span>
            <p className="text-xs text-green-700 mt-1">
              ✓ Fornybar strøm reduserer klimaavtrykket betydelig
            </p>
          </div>
        </label>
      </div>
    </div>
  )
}
