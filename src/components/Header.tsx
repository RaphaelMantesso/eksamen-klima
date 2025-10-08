'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-green-700 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl sm:text-2xl font-bold hover:text-green-200 transition-colors">
            🌍 Klimakampen
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            <Link
              href="/klimatiltak"
              className="hover:text-green-200 transition-colors font-medium text-sm lg:text-base"
            >
              Klimatiltak
            </Link>
            <Link
              href="/klima-verstinger"
              className="hover:text-green-200 transition-colors font-medium text-sm lg:text-base"
            >
              Klima-verstinger
            </Link>
            <Link
              href="/klimakalkulator"
              className="hover:text-green-200 transition-colors font-medium text-sm lg:text-base"
            >
              Klimakalkulator
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-green-600">
            <div className="flex flex-col space-y-3 pt-4">
              <Link
                href="/klimatiltak"
                className="hover:text-green-200 transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                🌱 Klimatiltak
              </Link>
              <Link
                href="/klima-verstinger"
                className="hover:text-green-200 transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                ⚠️ Klima-verstinger
              </Link>
              <Link
                href="/klimakalkulator"
                className="hover:text-green-200 transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                🧮 Klimakalkulator
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
