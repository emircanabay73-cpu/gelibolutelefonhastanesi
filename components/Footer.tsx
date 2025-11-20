'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Footer() {
  const router = useRouter()
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  return (
    <footer className="bg-primary-dark text-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative bg-transparent">
                <Image 
                  src="/footer-logo1.png" 
                  alt="O-KN Global Logo" 
                  width={70} 
                  height={70}
                  className="h-14 w-auto object-contain bg-transparent"
                  unoptimized
                />
              </div>
              <span className="text-xl font-bold text-primary-gold">O-KN Global</span>
            </Link>
            <p className="text-gray-300">
              Gelibolu'da telefon tamiri konusunda uzman ekibimizle hizmetinizdeyiz.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/telefon-hastanesi#hakkimizda" className="text-gray-300 hover:text-primary-gold transition">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/telefon-hastanesi#hizmetlerimiz" className="text-gray-300 hover:text-primary-gold transition">
                  Hizmetlerimiz
                </Link>
              </li>
              <li>
                <Link href="/telefon-hastanesi#iletisim" className="text-gray-300 hover:text-primary-gold transition">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">İletişim</h4>
            <ul className="space-y-2 text-gray-300">
              <li>📍 Yukarı Çarşı No:4 Telefon Hastanesi, Camiikebir, Gelibolulu Mustafa Ali Bey Cd., 17500 Gelibolu/Çanakkale</li>
              <li>📞 <a href="tel:05309304565" className="hover:text-primary-gold transition">0530 930 45 65</a></li>
              <li>✉️ <a href="mailto:telefonhastanesiinfo@gmail.com" className="hover:text-primary-gold transition">telefonhastanesiinfo@gmail.com</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400">
            <div className="flex items-center gap-3">
              <div className="relative bg-transparent">
                <Image 
                  src="/footer-logo1.png" 
                  alt="O-KN Global Logo" 
                  width={40} 
                  height={40}
                  className="h-8 w-auto object-contain bg-transparent"
                  unoptimized
                />
              </div>
              <p>&copy; {new Date().getFullYear()} O-KN Global. Tüm hakları saklıdır.</p>
            </div>
            <div className="relative">
              <button
                onClick={() => setShowAdminLogin(!showAdminLogin)}
                className="text-xs text-gray-500 hover:text-primary-gold transition"
              >
                {showAdminLogin ? '▼ Admin' : '▶ Admin'}
              </button>
              
              {showAdminLogin && (
                <div className="absolute bottom-full right-0 mb-2 bg-gray-800 p-4 rounded-lg shadow-xl min-w-[280px] z-50">
                    <h3 className="text-sm font-semibold text-primary-gold mb-3">
                      Yönetici Girişi
                    </h3>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setLoginError('')
                      setIsLoading(true)

                      try {
                        const response = await fetch('/api/auth/login', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                          },
                          body: JSON.stringify({ username, password }),
                        })

                        const data = await response.json()

                        if (response.ok) {
                          router.push('/admin')
                        } else {
                          setLoginError(data.error || 'Giriş başarısız')
                        }
                      } catch (error) {
                        setLoginError('Bir hata oluştu')
                      } finally {
                        setIsLoading(false)
                      }
                    }}
                    className="space-y-3"
                  >
                    <input
                      type="text"
                      placeholder="Kullanıcı Adı"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-sm border border-gray-600 rounded bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-gold focus:border-transparent"
                    />
                    <input
                      type="password"
                      placeholder="Şifre"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-sm border border-gray-600 rounded bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-gold focus:border-transparent"
                    />
                    {loginError && (
                      <div className="bg-red-900 text-red-200 p-2 rounded text-xs">
                        {loginError}
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-primary-gold text-primary-dark py-2 rounded text-sm font-semibold hover:bg-primary-gold-light transition disabled:opacity-50"
                    >
                      {isLoading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

