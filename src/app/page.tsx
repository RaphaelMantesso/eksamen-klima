import Link from 'next/link'

export default function Home() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-4 text-green-700">
          🌍 Velkommen til Klimakampen
        </h1>
        <p className="text-lg sm:text-xl text-center text-white mb-8 sm:mb-12 max-w-3xl mx-auto font-medium">
          Din guide til et mer bærekraftig liv - lær, sammenlign og handle
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <Link href="/klimatiltak" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="text-4xl sm:text-5xl mb-4">🌱</div>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3 text-green-600 group-hover:text-green-700">
                Klimatiltak
              </h2>
              <p className="text-gray-800 text-sm sm:text-base">
                Oppdag 10 enkle tiltak du kan ta i hverdagen for å redusere ditt klimaavtrykk
              </p>
              <div className="mt-4 text-green-600 font-medium group-hover:text-green-700 text-sm">
                Les mer →
              </div>
            </div>
          </Link>

          <Link href="/klima-verstinger" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="text-4xl sm:text-5xl mb-4">⚠️</div>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3 text-red-600 group-hover:text-red-700">
                Klima-verstinger
              </h2>
              <p className="text-gray-800 text-sm sm:text-base">
                Se hvilke land som slipper ut mest CO₂ per person i verden
              </p>
              <div className="mt-4 text-red-600 font-medium group-hover:text-red-700 text-sm">
                Se statistikk →
              </div>
            </div>
          </Link>

          <Link href="/klimakalkulator" className="group md:col-span-2 lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="text-4xl sm:text-5xl mb-4">🧮</div>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3 text-blue-600 group-hover:text-blue-700">
                Klimakalkulator
              </h2>
              <p className="text-gray-800 text-sm sm:text-base">
                Beregn ditt eget klimaavtrykk og sammenlign med gjennomsnittet
              </p>
              <div className="mt-4 text-blue-600 font-medium group-hover:text-blue-700 text-sm">
                Start kalkulator →
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
