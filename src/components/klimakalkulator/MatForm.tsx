import { KlimakalkulatorData } from '@/lib/klimakalkulator-data'

interface MatFormProps {
  data: KlimakalkulatorData['mat']
  onChange: (updates: Partial<KlimakalkulatorData['mat']>) => void
}

export default function MatForm({ data, onChange }: MatFormProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <div className="text-3xl mr-4">🍽️</div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Mat og kosthold</h3>
          <p className="text-gray-600">Hva spiser du?</p>
        </div>
      </div>

      {/* Kjøtt */}
      <div className="bg-red-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hvor mange kjøttmåltider spiser du per uke?
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="number"
            min="0"
            max="21"
            value={data.kjottMaltider}
            onChange={(e) => onChange({ kjottMaltider: Number(e.target.value) })}
            className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900 bg-white"
          />
          <span className="text-sm text-gray-600">måltider per uke</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Inkluderer alle måltider med kjøtt (frokost, lunsj, middag)
        </p>
      </div>

      {/* Fisk */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hvor mange fiskmåltider spiser du per uke?
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="number"
            min="0"
            max="21"
            value={data.fiskMaltider}
            onChange={(e) => onChange({ fiskMaltider: Number(e.target.value) })}
            className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
          />
          <span className="text-sm text-gray-600">måltider per uke</span>
        </div>
      </div>

      {/* Lokal mat */}
      <div className="bg-green-50 p-4 rounded-lg">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={data.lokalMat}
            onChange={(e) => onChange({ lokalMat: e.target.checked })}
            className="mr-3 text-green-600 focus:ring-green-500"
          />
          <div>
            <span className="text-sm font-medium text-gray-800">
              Jeg kjøper hovedsakelig lokalprodusert mat
            </span>
            <p className="text-xs text-green-700 mt-1">
              ✓ Lokal mat reduserer transportutslipp
            </p>
          </div>
        </label>
      </div>

      {/* Matsvinn */}
      <div className="bg-orange-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hvor mye mat kaster du? (estimat)
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="range"
            min="0"
            max="50"
            value={data.matsvinn}
            onChange={(e) => onChange({ matsvinn: Number(e.target.value) })}
            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-sm font-medium text-gray-700 w-16">
            {data.matsvinn}%
          </span>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Kaster aldri mat</span>
          <span>Kaster mye mat</span>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Gjennomsnittlig nordmann kaster ca. 20% av maten
        </p>
      </div>
    </div>
  )
}
