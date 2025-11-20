import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'O-KN Global - Çok Sektörlü İş Çözümleri',
  description: 'O-KN Global - Telefon Hastanesi, Madencilik, Gıda ve Tekstil alanlarında profesyonel hizmetler. Kalite ve müşteri memnuniyeti odaklı çözümler.',
  keywords: 'O-KN Global, telefon tamiri, madencilik, gıda, tekstil, gelibolu telefon tamiri',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

