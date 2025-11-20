export default function Contact() {
  return (
    <section id="iletisim" className="py-20 bg-primary-dark text-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">İletişim</h2>
          <p className="text-lg text-gray-300">
            Bize ulaşın, sorularınızı yanıtlayalım
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-800 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold mb-6 text-primary-gold">İletişim Bilgileri</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-2xl mr-4">📍</span>
                <div>
                  <p className="font-semibold">Adres</p>
                  <p className="text-gray-300">Yukarı Çarşı No:4 Telefon Hastanesi</p>
                  <p className="text-gray-300">Camiikebir, Gelibolulu Mustafa Ali Bey Cd.</p>
                  <p className="text-gray-300">17500 Gelibolu/Çanakkale</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-2xl mr-4">📞</span>
                <div>
                  <p className="font-semibold">Telefon</p>
                  <p className="text-gray-300">
                    <a href="tel:05309304565" className="hover:text-primary-gold transition">0530 930 45 65</a>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-2xl mr-4">✉️</span>
                <div>
                  <p className="font-semibold">E-posta</p>
                  <p className="text-gray-300">
                    <a href="mailto:telefonhastanesiinfo@gmail.com" className="hover:text-primary-gold transition">telefonhastanesiinfo@gmail.com</a>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-2xl mr-4">🕒</span>
                <div>
                  <p className="font-semibold">Çalışma Saatleri</p>
                  <p className="text-gray-300">Pazartesi - Cumartesi: 09:00 - 19:00</p>
                  <p className="text-gray-300">Pazar: Kapalı</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold mb-6 text-primary-gold">Konum</h3>
            <div className="bg-gray-700 rounded-lg h-64 flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.5!2d26.67!3d40.41!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI0JzM2LjAiTiAyNsKwNDAnMTIuMCJF!5e0!3m2!1str!2str!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              ></iframe>
            </div>
            <p className="text-gray-300 mt-4 text-sm">
              Mağazamız Gelibolu merkezde, kolay ulaşılabilir bir konumdadır.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

