import { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact - ABT Dental București | Programează Consultația | Telefon, Email',
  description: 'Contactează ABT Dental București pentru programări, întrebări sau urgențe dentare. Telefon: +40 733 525 544, Email: contact@abt-dental.ro. Programează consultația gratuită!',
  openGraph: {
    title: 'Contact - ABT Dental București',
    description: 'Programează consultația gratuită la ABT Dental București. Telefon: +40 733 525 544, Email: contact@abt-dental.ro',
    images: ['/images/contact-og.jpg'],
  },
}

export default function ContactPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6">
              <span className="text-primary-500">Contactează-ne</span>
            </h1>
            <p className="text-large text-neutral-600 mb-8">
              Programează-ți consultația gratuită sau contactează-ne pentru orice întrebări 
              despre serviciile noastre stomatologice.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <h2 className="heading-3 mb-6">Informații de Contact</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-neutral-900 mb-2">Adresa</h3>
                      <p className="text-neutral-600">
                        Str. Matei Voievod 60<br />
                        București 030167, România
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-neutral-900 mb-2">Telefon</h3>
                      <p className="text-neutral-600 mb-4">
                        <a href="tel:+40733525544" className="hover:text-primary-500 transition-colors">
                          +40 733 525 544
                        </a><br />
                        <span className="text-sm text-neutral-500">Luni - Vineri: 08:00 - 20:00</span>
                      </p>
                      
                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a 
                          href="tel:+40733525544" 
                          className="inline-flex items-center justify-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200 text-sm font-medium"
                        >
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                          </svg>
                          Sună Acum
                        </a>
                        <a 
                          href="https://wa.me/40733525544?text=Bună! Aș dori să programez o consultație la ABT Dental." 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 text-sm font-medium"
                        >
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                          </svg>
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-neutral-900 mb-2">Email</h3>
                      <p className="text-neutral-600">
                        <a href="mailto:contact@abt-dental.ro" className="hover:text-primary-500 transition-colors">
                          contact@abt-dental.ro
                        </a><br />
                        <span className="text-sm text-neutral-500">Răspundem în 24 de ore</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-neutral-900 mb-2">Program</h3>
                      <div className="text-neutral-600 space-y-1">
                        <p>Luni - Vineri: 08:00 - 20:00</p>
                        <p>Sâmbătă: 09:00 - 15:00</p>
                        <p>Duminică: Închis</p>
                        <p className="text-sm text-neutral-500">Urgențe: 24/7</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps */}
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.7978459674614!2d26.126977376661337!3d44.43730880136498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff9b46af4ca7%3A0x1aeea561f8a4d621!2sABT%20Dental!5e0!3m2!1sen!2sro!4v1761021589438!5m2!1sen!2sro" 
                  width="100%" 
                  height="450" 
                  style={{border: 0}} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-64"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Întrebări Frecvente</h2>
            <p className="text-large max-w-3xl mx-auto">
              Răspundem la cele mai frecvente întrebări despre serviciile noastre 
              și procedurile stomatologice.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Cât costă o consultație la ABT Dental?
              </h3>
              <p className="text-neutral-600">
                Consultația inițială este gratuită și include examinarea completă a dinților, 
                planificarea tratamentului și estimarea costurilor. Pentru tratamente specifice, 
                costurile variază în funcție de complexitatea procedurii.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Cât durează un tratament cu implanturi dentare?
              </h3>
              <p className="text-neutral-600">
                Durata tratamentului cu implanturi variază în funcție de cazul individual. 
                În general, procesul durează între 3-6 luni, incluzând perioada de integrare 
                a implantului în os. Vom discuta în detaliu planul de tratament în timpul consultației.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Oferiți servicii de urgență?
              </h3>
              <p className="text-neutral-600">
                Da, oferim servicii de urgență 24/7 pentru cazurile acute care necesită 
                intervenție imediată.                 Pentru urgențe, sună-ne la +40 733 525 544 și 
                te vom programa cât mai rapid posibil.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Ce metode de plată acceptați?
              </h3>
              <p className="text-neutral-600">
                Acceptăm plăți în numerar, cu cardul, prin transfer bancar și oferim 
                și opțiuni de plată în rate pentru tratamentele mai complexe. 
                Discutăm toate opțiunile de plată în timpul consultației.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Cât de des trebuie să vin la control?
              </h3>
              <p className="text-neutral-600">
                Recomandăm un control stomatologic la fiecare 6 luni pentru prevenție. 
                Pentru pacienții cu probleme parodontale sau în timpul tratamentelor 
                ortodontice, pot fi necesare vizite mai frecvente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-white mb-6">
            Gata Să Îți Îmbunătățești Zâmbetul?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Programează-ți consultația gratuită astăzi și descoperă cum putem 
            îți oferi zâmbetul perfect cu serviciile noastre profesionale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#programare" className="bg-white text-primary-500 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Programează Consultația Gratuită
            </a>
            <a href="tel:+40733525544" className="border-2 border-white text-white hover:bg-white hover:text-primary-500 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
              Sună Acum: +40 733 525 544
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
