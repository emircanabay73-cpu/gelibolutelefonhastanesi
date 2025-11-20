'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const isTelefonHastanesi = pathname?.startsWith('/telefon-hastanesi')

  return (
    <nav className="bg-primary-dark text-primary-light shadow-lg sticky top-0 z-50 border-b border-primary-gold border-opacity-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative bg-transparent p-1">
                <Image 
                  src="/footer-logo1.png" 
                  alt="O-KN Global Logo" 
                  width={70} 
                  height={70}
                  className="h-14 w-auto object-contain bg-transparent"
                  priority
                  unoptimized
                />
              </div>
              <span className="text-xl font-bold text-primary-gold hidden sm:block">
                {isTelefonHastanesi ? 'Telefon Hastanesi' : 'O-KN Global'}
              </span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
                Ana Sayfa
              </Link>
              {isTelefonHastanesi ? (
                <>
                  <Link href="/telefon-hastanesi#hakkimizda" className="px-3 py-2 rounded-md text-sm font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
                    Hakkımızda
                  </Link>
                  <Link href="/telefon-hastanesi#hizmetlerimiz" className="px-3 py-2 rounded-md text-sm font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
                    Hizmetlerimiz
                  </Link>
                  <Link href="/telefon-hastanesi#iletisim" className="px-3 py-2 rounded-md text-sm font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
                    İletişim
                  </Link>
                </>
              ) : (
                <Link href="/telefon-hastanesi" className="px-3 py-2 rounded-md text-sm font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
                  Telefon Hastanesi
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-primary-light hover:bg-primary-gold hover:text-primary-dark focus:outline-none transition"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-primary-dark">
            <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
              Ana Sayfa
            </Link>
            {isTelefonHastanesi ? (
              <>
                <Link href="/telefon-hastanesi#hakkimizda" className="block px-3 py-2 rounded-md text-base font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
                  Hakkımızda
                </Link>
                <Link href="/telefon-hastanesi#hizmetlerimiz" className="block px-3 py-2 rounded-md text-base font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
                  Hizmetlerimiz
                </Link>
                <Link href="/telefon-hastanesi#iletisim" className="block px-3 py-2 rounded-md text-base font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
                  İletişim
                </Link>
              </>
            ) : (
              <Link href="/telefon-hastanesi" className="block px-3 py-2 rounded-md text-base font-medium text-primary-light hover:bg-primary-gold hover:text-primary-dark transition">
                Telefon Hastanesi
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

