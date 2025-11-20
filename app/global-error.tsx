'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="tr">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-primary-dark mb-4">Kritik Hata</h1>
            <p className="text-gray-600 mb-8">{error.message || 'Beklenmeyen bir hata oluştu'}</p>
            <button
              onClick={reset}
              className="bg-primary-gold text-primary-dark px-6 py-3 rounded-lg font-semibold hover:bg-primary-gold-light transition"
            >
              Tekrar Dene
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}

