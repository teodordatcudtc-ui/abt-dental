import { Metadata } from 'next'
import ServiceCard from '@/components/ServiceCard'

export const metadata: Metadata = {
  title: 'Servicii Stomatologice - ABT Dental București | Implantologie, Ortodonție, Estetică',
  description: 'Descoperă gama completă de servicii stomatologice la ABT Dental: implantologie, ortodonție, estetică dentală, endodonție, parodontologie și chirurgie orală în București.',
  openGraph: {
    title: 'Servicii Stomatologice - ABT Dental București',
    description: 'Servicii complete de stomatologie modernă: implantologie, ortodonție, estetică dentală și multe altele.',
    images: ['/images/servicii-og.jpg'],
  },
}

export default function ServiciiPage() {
  const services = [
    {
      title: 'Implantologie Dentară',
      description: 'Înlocuirea dinților lipsă cu implanturi dentare de calitate superioară, folosind tehnologia 3D și materiale premium pentru un rezultat durabil și natural.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/implantologie',
      features: [
        'Implanturi dentare premium Straumann',
        'Planificare 3D cu tehnologie CBCT',
        'Garanție 10 ani pentru implanturi',
        'Recuperare rapidă și fără durere',
        'Proceduri mini-invazive',
        'Rezultate estetice perfecte'
      ]
    },
    {
      title: 'Ortodonție Modernă',
      description: 'Corectarea poziției dinților cu aparate dentare moderne, incluzând Invisalign, aparate linguale și sisteme Damon pentru un zâmbet perfect.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/ortodontie',
      features: [
        'Aparate Invisalign invizibile',
        'Aparate linguale discrete',
        'Sistem Damon pentru tratament rapid',
        'Planificare digitală 3D',
        'Urmărire progres prin aplicație',
        'Tratament personalizat pentru toate vârstele'
      ]
    },
    {
      title: 'Estetică Dentară',
      description: 'Îmbunătățirea aspectului dinților prin fațete dentare, albire profesională, bonding dentar și reconstrucții estetice pentru un zâmbet strălucitor.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/estetica-dentara',
      features: [
        'Fațete dentare ceramice',
        'Albire profesională cu laser',
        'Bonding dentar estetic',
        'Design digital al zâmbetului',
        'Reconstrucții cu compozit',
        'Makeover dentar complet'
      ]
    },
    {
      title: 'Endodonție Avansată',
      description: 'Tratamentul canalului radicular cu tehnici moderne și fără durere, folosind microscop operator și tehnologii de ultimă generație pentru salvarea dinților.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/endodontie',
      features: [
        'Tratament fără durere cu anestezie modernă',
        'Microscop operator pentru precizie maximă',
        'Gutaperca calcinată pentru siguranță',
        'Garanție 5 ani pentru tratament',
        'Tehnici de sterilizare avansate',
        'Salvarea dinților considerați irecuperabili'
      ]
    },
    {
      title: 'Parodontologie',
      description: 'Tratamentul bolilor parodontale și regenerarea țesuturilor de susținere ale dinților folosind tehnici moderne și laser terapie.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/parodontologie',
      features: [
        'Tratament parodontal non-chirurgical',
        'Regenerare țesuturi cu laser',
        'Îngrijire personalizată a gingiilor',
        'Prevenirea pierderii dinților',
        'Tratament cu plasma bogată în trombocite',
        'Urmărire pe termen lung'
      ]
    },
    {
      title: 'Chirurgie Orală',
      description: 'Intervenții chirurgicale complexe, incluzând extracții de măsele de minte, implanturi multiple și reconstrucții osoase pentru rezultate optime.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/chirurgie-orala',
      features: [
        'Extracții complexe de măsele de minte',
        'Implanturi multiple în aceeași zi',
        'Sedare conștientă pentru confort',
        'Reconstrucții osoase cu grefe',
        'Sinus lift pentru implanturi maxilare',
        'Recuperare ghidată și monitorizată'
      ]
    },
    {
      title: 'Proteze Dentare',
      description: 'Proteze dentare fixe și mobile de calitate superioară, incluzând proteze pe implanturi și proteze complete pentru un confort maxim.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/proteze-dentare',
      features: [
        'Proteze fixe pe implanturi',
        'Proteze mobile moderne',
        'Proteze complete cu suport pe implanturi',
        'Materiale biocompatibile',
        'Design personalizat pentru confort',
        'Garanție și întreținere inclusă'
      ]
    },
    {
      title: 'Consultații și Prevenție',
      description: 'Consultații stomatologice complete, examene de rutină, curățare profesională și programe de prevenție pentru menținerea sănătății dentare.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/consultatii-preventie',
      features: [
        'Consultații stomatologice complete',
        'Curățare profesională cu ultrasunete',
        'Fluorizare pentru prevenție',
        'Screening pentru cancer oral',
        'Programe de prevenție personalizate',
        'Urmărire pe termen lung'
      ]
    }
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6">
              Servicii Stomatologice <span className="text-primary-500">Complete</span>
            </h1>
            <p className="text-large text-neutral-600 mb-8">
              La ABT Dental oferim o gamă completă de servicii stomatologice moderne, 
              folosind tehnologia de ultimă generație și materiale de calitate superioară 
              pentru a-ți oferi cea mai bună îngrijire dentară.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact#programare" className="btn-primary">
                Programează Consultația
              </a>
              <a href="tel:+40733525544" className="btn-secondary">
                Sună: +40 733 525 544
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
                href={service.href}
                features={service.features}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Tehnologie de Ultimă Generație</h2>
              <p className="text-large mb-8">
                Folosim cele mai moderne tehnologii în stomatologie pentru a-ți oferi 
                tratamente precise, confortabile și cu rezultate durabile.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Imaging 3D CBCT</h3>
                    <p className="text-neutral-600">
                      Tehnologie de imagistică 3D pentru planificarea precisă a tratamentelor și diagnosticul avansat.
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
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Microscop Operator</h3>
                    <p className="text-neutral-600">
                      Microscop operator pentru tratamente endodontice de precizie maximă și rezultate superioare.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Laser Dentar</h3>
                    <p className="text-neutral-600">
                      Tehnologie laser pentru tratamente parodontale, albire și proceduri chirurgicale minim invazive.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-32 h-32 text-primary-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <p className="text-primary-400 font-medium">Echipamente Moderne</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-white mb-6">
            Ai Nevoie de un Tratament Dentar?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Contactează-ne pentru o consultație gratuită și descoperă cum putem îmbunătăți sănătatea și aspectul dinților tăi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact#programare" className="bg-white text-primary-500 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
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
