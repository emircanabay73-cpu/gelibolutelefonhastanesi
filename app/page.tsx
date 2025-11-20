'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

type Section = {
  id: string
  title: string
  icon: string
  description: string
  color: string
  hoverColor: string
  link: string
  available: boolean
}

export default function Home() {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null)

  const sections: Section[] = [
    {
      id: 'telefon-hastanesi',
      title: 'Telefon Hastanesi',
      icon: '📱',
      description: 'Profesyonel telefon tamiri ve onarım hizmetleri',
      color: 'from-primary-gold to-primary-gold-dark',
      hoverColor: 'from-primary-gold-light to-primary-gold',
      link: '/telefon-hastanesi',
      available: true,
    },
    {
      id: 'madencilik',
      title: 'Madencilik',
      icon: '⛏️',
      description: 'Madencilik ve doğal kaynak yönetimi',
      color: 'from-gray-600 to-gray-700',
      hoverColor: 'from-gray-700 to-gray-800',
      link: '#',
      available: false,
    },
    {
      id: 'gida',
      title: 'Gıda',
      icon: '🍽️',
      description: 'Kaliteli gıda ürünleri ve hizmetleri',
      color: 'from-green-500 to-green-600',
      hoverColor: 'from-green-600 to-green-700',
      link: '#',
      available: false,
    },
    {
      id: 'tekstil',
      title: 'Tekstil',
      icon: '👕',
      description: 'Tekstil üretimi ve tasarım hizmetleri',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'from-blue-600 to-blue-700',
      link: '#',
      available: false,
    },
  ]

  const handleSectionClick = (section: Section) => {
    if (!section.available) {
      setHoveredSection(section.id)
      setTimeout(() => setHoveredSection(null), 2000)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-dark via-gray-900 to-primary-dark text-white py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <div className="flex justify-center mb-8 animate-slide-up">
              <div className="relative bg-transparent p-2">
                <Image 
                  src="/footer-logo1.png" 
                  alt="O-KN Global Logo" 
                  width={200} 
                  height={133}
                  className="h-32 md:h-40 w-auto object-contain bg-transparent"
                  priority
                  unoptimized
                />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up text-primary-gold">
              O-KN Global
            </h1>
            <div className="w-24 h-1 bg-primary-gold mx-auto mb-8 animate-scale-in"></div>
            <p className="text-xl md:text-3xl mb-4 text-gray-200 animate-slide-up-delay">
              Çok Sektörlü İş Çözümleri
            </p>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto animate-fade-in-delay">
              Telefon Hastanesi, Madencilik, Gıda ve Tekstil alanlarında 
              profesyonel hizmetler sunuyoruz. Kalite ve müşteri memnuniyeti odaklı çalışıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-primary-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-dark mb-4">
              Hizmet Alanlarımız
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Farklı sektörlerde uzman ekibimizle hizmetinizdeyiz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sections.map((section, index) => (
              <div
                key={section.id}
                className="group relative"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                {section.available ? (
                  <Link
                    href={section.link}
                    className={`block relative h-full bg-gradient-to-br ${section.color} rounded-2xl p-8 shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br ${section.hoverColor}`}
                  >
                    <div className="text-6xl mb-4 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      {section.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-3" style={{ color: 'white' }}>{section.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                      {section.description}
                    </p>
                    <div className="mt-6 flex items-center text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: 'white' }}>
                      Detayları Gör
                      <span className="ml-2">→</span>
                    </div>
                  </Link>
                ) : (
                  <div
                    onClick={() => handleSectionClick(section)}
                    className={`block relative h-full bg-gradient-to-br ${section.color} rounded-2xl p-8 shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br ${section.hoverColor} cursor-pointer`}
                    style={{ color: 'white' }}
                  >
                    <div className="text-6xl mb-4 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      {section.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-3" style={{ color: 'white' }}>{section.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                      {section.description}
                    </p>
                    <div className="mt-6">
                      {hoveredSection === section.id ? (
                        <div className="bg-white/30 backdrop-blur-sm rounded-lg p-4 text-center animate-bounce">
                          <p className="text-base font-bold text-white">Yapım aşamasında...</p>
                        </div>
                      ) : (
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center border border-white/20">
                          <p className="text-sm font-semibold opacity-90">Yakında</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
