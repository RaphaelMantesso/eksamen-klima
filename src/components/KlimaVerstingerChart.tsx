import { KlimaVerstinger } from '@/lib/klima-verstinger-data'

interface KlimaVerstingerChartProps {
  data: KlimaVerstinger[]
}

export default function KlimaVerstingerChart({ data }: KlimaVerstingerChartProps) {
  const maxValue = Math.max(...data.map(country => country.co2PerCapita))
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-6 text-gray-900">
        CO₂-utslipp per person (tonn per år)
      </h3>
      
      <div className="space-y-4">
        {data.map((country, index) => {
          const percentage = (country.co2PerCapita / maxValue) * 100
          
          return (
            <div key={country.country} className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-lg mr-2">{country.flag}</span>
                  <span className="text-sm font-medium text-gray-900 truncate max-w-32">
                    {country.country}
                  </span>
                </div>
                <span className="text-sm font-semibold text-red-600">
                  {country.co2PerCapita} tonn
                </span>
              </div>
              
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div 
                    className={`h-6 rounded-full transition-all duration-1000 ease-out ${
                      index < 3 ? 'bg-red-500' :
                      index < 10 ? 'bg-orange-400' :
                      'bg-yellow-400'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                
                {/* Rank badge */}
                <div className={`absolute -left-2 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  index === 0 ? 'bg-yellow-400 text-yellow-900' :
                  index === 1 ? 'bg-gray-300 text-gray-800' :
                  index === 2 ? 'bg-orange-400 text-orange-900' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {country.rank}
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Legend */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex flex-wrap gap-4 text-xs">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
            <span className="text-gray-600">Top 3 (høyest utslipp)</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-orange-400 rounded mr-2"></div>
            <span className="text-gray-600">Rang 4-10</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-yellow-400 rounded mr-2"></div>
            <span className="text-gray-600">Rang 11-20</span>
          </div>
        </div>
        
        <p className="text-xs text-gray-500 mt-4">
          Grafisk fremstilling av CO₂-utslipp per innbygger. Lengden på hver bar representerer utslippsnivået.
        </p>
      </div>
    </div>
  )
}
