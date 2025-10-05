export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Klimakampen</h3>
            <p className="text-gray-300 text-sm">
              En nettside dedikert til å hjelpe deg med å redusere ditt klimaavtrykk 
              gjennom enkle tiltak i hverdagen.
            </p>
          </div>
          
          <div>
            <h4 className="text-md font-semibold mb-4">Navigasjon</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/klimatiltak" className="text-gray-300 hover:text-white transition-colors">Klimatiltak</a></li>
              <li><a href="/klima-verstinger" className="text-gray-300 hover:text-white transition-colors">Klima-verstinger</a></li>
              <li><a href="/klimakalkulator" className="text-gray-300 hover:text-white transition-colors">Klimakalkulator</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-md font-semibold mb-4">Om prosjektet</h4>
            <p className="text-gray-300 text-sm">
              Dette er et eksamenprosjekt for Javascript rammeverk, 
              høst 2025.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Klimakampen. Laget for eksamen i Javascript rammeverk.
          </p>
        </div>
      </div>
    </footer>
  )
}
