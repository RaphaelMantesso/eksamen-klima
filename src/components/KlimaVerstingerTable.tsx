import { KlimaVerstinger } from '@/lib/klima-verstinger-data'

interface KlimaVerstingerTableProps {
  data: KlimaVerstinger[]
}

export default function KlimaVerstingerTable({ data }: KlimaVerstingerTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">Rang</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Land</th>
              <th className="px-6 py-4 text-right text-sm font-semibold">CO₂ per person</th>
              <th className="px-6 py-4 text-right text-sm font-semibold">Befolkning</th>
              <th className="px-6 py-4 text-right text-sm font-semibold">Totale utslipp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((country, index) => (
              <tr 
                key={country.country}
                className={`hover:bg-gray-50 transition-colors ${
                  index < 3 ? 'bg-red-50' : ''
                }`}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                      index === 0 ? 'bg-yellow-400 text-yellow-900' :
                      index === 1 ? 'bg-gray-300 text-gray-800' :
                      index === 2 ? 'bg-orange-400 text-orange-900' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {country.rank}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{country.flag}</span>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {country.country}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="text-sm font-semibold text-red-600">
                    {country.co2PerCapita} tonn
                  </div>
                  <div className="text-xs text-gray-500">per år</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="text-sm text-gray-900">
                    {country.population.toFixed(1)} mill.
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="text-sm text-gray-900">
                    {country.totalEmissions.toFixed(1)} mill. tonn
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Footer with note */}
      <div className="bg-gray-50 px-6 py-4 border-t">
        <p className="text-xs text-gray-600">
          * Data basert på CO₂-utslipp per innbygger per år. Kilde: Global Carbon Atlas og Our World in Data.
        </p>
      </div>
    </div>
  )
}
