import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-green-700 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:text-green-200 transition-colors">
            Klimakampen
          </Link>
          
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/klimatiltak" 
              className="hover:text-green-200 transition-colors font-medium"
            >
              Klimatiltak
            </Link>
            <Link 
              href="/klima-verstinger" 
              className="hover:text-green-200 transition-colors font-medium"
            >
              Klima-verstinger
            </Link>
            <Link 
              href="/klimakalkulator" 
              className="hover:text-green-200 transition-colors font-medium"
            >
              Klimakalkulator
            </Link>
          </nav>
          
          {/* Mobile menu button */}
          <button className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
