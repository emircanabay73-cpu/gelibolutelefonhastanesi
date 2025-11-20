export default function Services() {
  const services = [
    {
      title: 'Ekran Değişimi',
      description: 'Orijinal ve kaliteli ekran parçaları ile profesyonel ekran değişimi hizmeti.',
      icon: '📱',
    },
    {
      title: 'Batarya Değişimi',
      description: 'Yüksek kapasiteli orijinal bataryalarla değişim hizmeti. Hızlı ve güvenilir.',
      icon: '🔋',
    },
    {
      title: 'Şarj Soketi Onarımı',
      description: 'Şarj sorunlarınızı çözüyoruz. Orijinal parçalarla kalıcı çözüm.',
      icon: '⚡',
    },
    {
      title: 'Kamera Değişimi',
      description: 'Arka ve ön kamera değişimi. Net ve kaliteli görüntü için.',
      icon: '📷',
    },
    {
      title: 'Hoparlör & Mikrofon',
      description: 'Ses sorunlarınızı çözüyoruz. Hoparlör ve mikrofon değişimi.',
      icon: '🔊',
    },
    {
      title: 'Su Hasarı Onarımı',
      description: 'Su hasarı yaşayan cihazlarınızı profesyonelce onarıyoruz.',
      icon: '💧',
    },
  ]

  return (
    <section id="hizmetlerimiz" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            Hizmetlerimiz
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Telefonunuzun tüm sorunlarını çözüyoruz. Uzman ekibimiz ve kaliteli parçalarımızla hizmetinizdeyiz.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-2 border-t-4 border-primary-gold"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-primary-dark mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

