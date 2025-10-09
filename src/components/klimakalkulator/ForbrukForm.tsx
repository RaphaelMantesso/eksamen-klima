import { KlimakalkulatorData } from '@/lib/klimakalkulator-data'

interface ForbrukFormProps {
  data: KlimakalkulatorData['forbruk']
  onChange: (updates: Partial<KlimakalkulatorData['forbruk']>) => void
}

export default function ForbrukForm({ data, onChange }: ForbrukFormProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <div className="text-3xl mr-4">🛍️</div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Forbruk og innkjøp</h3>
          <p className="text-gray-600">Hvor mye kjøper du?</p>
        </div>
      </div>

      {/* Nye klær */}
      <div className="bg-purple-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Hvor mange nye klær kjøper du per måned?
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="number"
            min="0"
            max="20"
            value={data.nyeKlaer}
            onChange={(e) => onChange({ nyeKlaer: Number(e.target.value) })}
            className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 bg-white"
          />
          <span className="text-sm text-gray-700">plagg per måned</span>
        </div>
        <p className="text-xs text-gray-600 mt-1">
          Inkluderer alle typer klær: t-skjorter, bukser, sko, jakker osv.
        </p>
      </div>

      {/* Elektronikk */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Hvor mange nye elektroniske produkter kjøper du per år?
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="number"
            min="0"
            max="10"
            value={data.elektronikk}
            onChange={(e) => onChange({ elektronikk: Number(e.target.value) })}
            className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
          />
          <span className="text-sm text-gray-700">produkter per år</span>
        </div>
        <p className="text-xs text-gray-600 mt-1">
          Eksempler: telefon, laptop, TV, høyttaler, smartklokke osv.
        </p>
      </div>

      {/* Gjenbruk */}
      <div className="bg-green-50 p-4 rounded-lg">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={data.gjenbruk}
            onChange={(e) => onChange({ gjenbruk: e.target.checked })}
            className="mr-3 text-green-600 focus:ring-green-500"
          />
          <div>
            <span className="text-sm font-medium text-gray-800">
              Jeg kjøper ofte brukte/gjenbrukte produkter
            </span>
            <p className="text-xs text-green-700 mt-1">
              ✓ Gjenbruk reduserer behovet for ny produksjon
            </p>
          </div>
        </label>
      </div>

      {/* Tips */}
      <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
        <h4 className="text-sm font-semibold text-gray-800 mb-2">💡 Tips for å redusere forbruksutslipp:</h4>
        <ul className="text-xs text-gray-700 space-y-1">
          <li>• Kjøp kvalitetsklær som varer lenger</li>
          <li>• Reparer elektronikk i stedet for å kjøpe nytt</li>
          <li>• Handle på bruktbutikker og finn.no</li>
          <li>• Lån eller del produkter du sjelden bruker</li>
          <li>• Velg produkter med miljømerking</li>
        </ul>
      </div>
    </div>
  )
}
