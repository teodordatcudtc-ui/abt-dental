import { Metadata } from 'next'
import ServiceCard from '@/components/ServiceCard'

export const metadata: Metadata = {
  title: 'Tratamente Dentare - ABT Dental București | Implantologie, Ortodonție, Estetică',
  description: 'Descoperă tratamentele dentare moderne la ABT Dental: implantologie, ortodonție, estetică dentală, endodonție, parodontologie și chirurgie orală în București.',
  openGraph: {
    title: 'Tratamente Dentare - ABT Dental București',
    description: 'Tratamente dentare moderne cu tehnologie de ultimă generație: implantologie, ortodonție, estetică dentală și multe altele.',
    images: ['/images/tratamente-og.jpg'],
  },
}

export default function TratamentePage() {
  const treatments = [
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
    }
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6">
              Tratamente <span className="text-primary-500">Dentare Moderne</span>
            </h1>
            <p className="text-large text-neutral-600 mb-8">
              Descoperă gama completă de tratamente dentare moderne la ABT Dental. 
              Folosim tehnologia de ultimă generație și materiale de calitate superioară 
              pentru a-ți oferi rezultate durabile și estetice.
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

      {/* Treatments Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {treatments.map((treatment, index) => (
              <ServiceCard
                key={treatment.title}
                title={treatment.title}
                description={treatment.description}
                icon={treatment.icon}
                href={treatment.href}
                features={treatment.features}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Procesul de Tratament</h2>
            <p className="text-large max-w-3xl mx-auto">
              Fiecare tratament la ABT Dental urmează un proces structurat și personalizat 
              pentru a-ți oferi cea mai bună experiență și rezultate optime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Consultație Inițială</h3>
              <p className="text-neutral-600">
                Examinăm starea dinților tăi și discutăm despre nevoile și așteptările tale.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Planificare Personalizată</h3>
              <p className="text-neutral-600">
                Creăm un plan de tratament adaptat nevoilor tale și bugetului disponibil.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Tratamentul</h3>
              <p className="text-neutral-600">
                Realizăm tratamentul folosind tehnologii moderne și materiale de calitate.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Urmărire și Îngrijire</h3>
              <p className="text-neutral-600">
                Monitorizăm rezultatele și oferim îngrijire continuă pentru durabilitate.
              </p>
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
            Contactează-ne pentru o consultație gratuită și descoperă cum putem îmbunătăți 
            sănătatea și aspectul dinților tăi cu tratamentele noastre moderne.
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
