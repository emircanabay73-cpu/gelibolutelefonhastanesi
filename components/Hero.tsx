export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-primary-gold-dark via-primary-gold to-primary-gold-light text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Telefon Hastanesi
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Gelibolu'da Profesyonel Telefon Tamiri Hizmetleri
          </p>
          <p className="text-lg mb-10 text-white/80 max-w-2xl mx-auto">
            Uzman ekibimizle telefonunuzun tüm sorunlarını çözüyoruz. 
            Ekran değişimi, batarya değişimi ve daha fazlası için bize ulaşın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#siparis"
              className="bg-primary-dark text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition shadow-lg"
            >
              Hemen Sipariş Gönder
            </a>
            <a
              href="#iletisim"
              className="bg-white text-primary-gold-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              İletişime Geç
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

