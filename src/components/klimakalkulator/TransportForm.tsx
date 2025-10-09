import { KlimakalkulatorData } from '@/lib/klimakalkulator-data'

interface TransportFormProps {
  data: KlimakalkulatorData['transport']
  onChange: (updates: Partial<KlimakalkulatorData['transport']>) => void
}

export default function TransportForm({ data, onChange }: TransportFormProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <div className="text-3xl mr-4">✈️</div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Transport</h3>
          <p className="text-gray-600">Hvordan reiser du?</p>
        </div>
      </div>

      {/* Fly */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hvor mange timer flyr du i løpet av et år?
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="number"
            min="0"
            max="200"
            value={data.flyTimer}
            onChange={(e) => onChange({ flyTimer: Number(e.target.value) })}
            className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
          />
          <span className="text-sm text-gray-600">timer</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Eksempel: Oslo-London tur/retur = ca. 4 timer
        </p>
      </div>

      {/* Bil */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hvor mange kilometer kjører du bil per år?
        </label>
        <div className="flex items-center space-x-4 mb-3">
          <input
            type="number"
            min="0"
            max="50000"
            step="1000"
            value={data.bilKm}
            onChange={(e) => onChange({ bilKm: Number(e.target.value) })}
            className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
          />
          <span className="text-sm text-gray-600">km per år</span>
        </div>
        
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hvilken type bil?
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: 'bensin', label: 'Bensin' },
            { value: 'diesel', label: 'Diesel' },
            { value: 'hybrid', label: 'Hybrid' },
            { value: 'elektrisk', label: 'Elektrisk' }
          ].map((option) => (
            <label key={option.value} className="flex items-center">
              <input
                type="radio"
                name="bilType"
                value={option.value}
                checked={data.bilType === option.value}
                onChange={(e) => onChange({ bilType: e.target.value as any })}
                className="mr-2 text-blue-600"
              />
              <span className="text-sm font-medium text-gray-800">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Kollektivtransport */}
      <div className="bg-green-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hvor mange timer bruker du kollektivtransport per uke?
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="number"
            min="0"
            max="50"
            value={data.kollektivTransport}
            onChange={(e) => onChange({ kollektivTransport: Number(e.target.value) })}
            className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 bg-white"
          />
          <span className="text-sm text-gray-600">timer per uke</span>
        </div>
        <p className="text-xs text-green-600 mt-1">
          ✓ Kollektivtransport reduserer ditt klimaavtrykk
        </p>
      </div>
    </div>
  )
}
