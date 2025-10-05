import Link from 'next/link'

export default function Home() {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4 text-green-700">
          Velkommen til Klimakampen
        </h1>
        <p className="text-lg text-center text-gray-600 mb-12">
          Din guide til et mer bærekraftig liv
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/klimatiltak" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold mb-3 text-green-600 group-hover:text-green-700">
                Klimatiltak
              </h2>
              <p className="text-gray-600">
                Oppdag 10 enkle tiltak du kan ta i hverdagen for å redusere ditt klimaavtrykk
              </p>
              <div className="mt-4 text-green-600 font-medium group-hover:text-green-700">
                Les mer →
              </div>
            </div>
          </Link>

          <Link href="/klima-verstinger" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold mb-3 text-red-600 group-hover:text-red-700">
                Klima-verstinger
              </h2>
              <p className="text-gray-600">
                Se hvilke land som slipper ut mest CO2 per person i verden
              </p>
              <div className="mt-4 text-red-600 font-medium group-hover:text-red-700">
                Se statistikk →
              </div>
            </div>
          </Link>

          <Link href="/klimakalkulator" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold mb-3 text-blue-600 group-hover:text-blue-700">
                Klimakalkulator
              </h2>
              <p className="text-gray-600">
                Beregn ditt eget klimaavtrykk og sammenlign med gjennomsnittet
              </p>
              <div className="mt-4 text-blue-600 font-medium group-hover:text-blue-700">
                Start kalkulator →
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
