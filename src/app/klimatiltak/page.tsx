import { klimatiltakData } from '@/lib/klimatiltak-data'
import KlimatiltakCard from '@/components/KlimatiltakCard'

export default function KlimatiltakPage() {
  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-green-700">
          Klimatiltak du kan ta i hverdagen
        </h1>
        <p className="text-lg text-center text-gray-600 mb-12">
          Her finner du 10 enkle tiltak som kan gjøre en stor forskjell for miljøet
        </p>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            Alle
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            Transport
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            Mat
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            Energi
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            Forbruk
          </button>
        </div>

        {/* Grid of klimatiltak cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {klimatiltakData.map((klimatiltak) => (
            <KlimatiltakCard key={klimatiltak.id} klimatiltak={klimatiltak} />
          ))}
        </div>
      </div>
    </div>
  )
}
