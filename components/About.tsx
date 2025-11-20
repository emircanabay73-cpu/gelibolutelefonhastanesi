export default function About() {

  return (
    <section id="hakkimizda" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-6">
              Hakkımızda
            </h2>
            <div className="space-y-4 text-gray-700">
              <p className="text-lg">
                <strong className="text-primary-gold">Telefon Hastanesi</strong> olarak, Gelibolu'da telefon tamiri konusunda uzman ekibimizle hizmet vermekteyiz.
              </p>
              <p>
                Yılların verdiği deneyim ve sürekli gelişen teknolojiye ayak uydurma anlayışımızla, müşterilerimize en kaliteli hizmeti sunmayı hedefliyoruz.
              </p>
              <p>
                Orijinal parçalar kullanarak, hızlı ve güvenilir onarım hizmetleri sağlıyoruz. Müşteri memnuniyeti bizim için her şeyden önemlidir.
              </p>
              <div className="mt-6 space-y-2">
                <div className="flex items-center">
                  <span className="text-primary-gold mr-2">✓</span>
                  <span>Uzman Teknik Ekip</span>
                </div>
                <div className="flex items-center">
                  <span className="text-primary-gold mr-2">✓</span>
                  <span>Orijinal ve Kaliteli Parçalar</span>
                </div>
                <div className="flex items-center">
                  <span className="text-primary-gold mr-2">✓</span>
                  <span>Hızlı Servis</span>
                </div>
                <div className="flex items-center">
                  <span className="text-primary-gold mr-2">✓</span>
                  <span>Uygun Fiyatlar</span>
                </div>
                <div className="flex items-center">
                  <span className="text-primary-gold mr-2">✓</span>
                  <span>Garanti</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-primary-gold-dark via-primary-gold to-primary-gold-light rounded-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Misyonumuz</h3>
            <p className="mb-6">
              Müşterilerimize en kaliteli telefon tamiri hizmetini sunarak, cihazlarını güvenle kullanmalarını sağlamak.
            </p>
            <h3 className="text-2xl font-bold mb-4">Vizyonumuz</h3>
            <p>
              Gelibolu ve çevresinde telefon tamiri konusunda öncü ve güvenilir bir marka olmak.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
