import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import TeamMember from '@/components/TeamMember'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ABT Dental - Cabinet Stomatologic București | Implantologie, Ortodonție, Estetică Dentară',
  description: 'Cabinet stomatologic ABT Dental din București oferă servicii complete de implantologie, ortodonție, estetică dentală și tratamente dentare de calitate superioară. Programează-ți consultația!',
  openGraph: {
    title: 'ABT Dental - Cabinet Stomatologic București',
    description: 'Servicii complete de implantologie, ortodonție și estetică dentală în București. Experiență de peste 15 ani în stomatologie.',
    images: ['/images/og-image.jpg'],
  },
}

export default function HomePage() {
  const services = [
    {
      title: 'Implantologie',
      description: 'Înlocuirea dinților lipsă cu implanturi dentare de calitate superioară, folosind tehnologia 3D și materiale premium.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/implantologie',
      features: ['Implanturi dentare premium', 'Tehnologie 3D', 'Garanție 10 ani', 'Recuperare rapidă']
    },
    {
      title: 'Ortodonție',
      description: 'Corectarea poziției dinților cu aparate dentare moderne, incluzând Invisalign și aparate linguale.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/ortodontie',
      features: ['Aparate Invisalign', 'Aparate linguale', 'Tratament personalizat', 'Urmărire digitală']
    },
    {
      title: 'Estetică Dentară',
      description: 'Îmbunătățirea aspectului dinților prin fațete dentare, albire și reconstrucții estetice.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/estetica-dentara',
      features: ['Fațete dentare', 'Albire profesională', 'Bonding dentar', 'Design digital']
    },
    {
      title: 'Endodonție',
      description: 'Tratamentul canalului radicular cu tehnici moderne și fără durere, salvând dinții afectați.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/endodontie',
      features: ['Tratament fără durere', 'Microscop operator', 'Gutaperca calcinată', 'Garanție 5 ani']
    },
    {
      title: 'Parodontologie',
      description: 'Tratamentul bolilor parodontale și regenerarea țesuturilor de susținere ale dinților.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/parodontologie',
      features: ['Tratament parodontal', 'Regenerare țesuturi', 'Laser terapie', 'Îngrijire personalizată']
    },
    {
      title: 'Chirurgie Orală',
      description: 'Intervenții chirurgicale complexe, incluzând extracții de măsele de minte și implanturi.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      href: '/tratamente/chirurgie-orala',
      features: ['Extracții complexe', 'Implanturi multiple', 'Sedare conștientă', 'Recuperare ghidată']
    }
  ]

  const teamMembers = [
    {
      name: 'Dr. Ana Maria Popescu',
      position: 'Medic Stomatolog Principal',
      specialization: 'Implantologie, Chirurgie Orală',
      experience: '15+ ani experiență',
      education: [
        'Universitatea de Medicină și Farmacie Carol Davila',
        'Specializare Implantologie - Universitatea din Zurich',
        'Certificare Straumann, Nobel Biocare'
      ],
      image: '/images/team/dr-ana-popescu.jpg'
    },
    {
      name: 'Dr. Mihai Alexandrescu',
      position: 'Medic Stomatolog',
      specialization: 'Ortodonție, Estetică Dentară',
      experience: '12+ ani experiență',
      education: [
        'Universitatea de Medicină și Farmacie Carol Davila',
        'Specializare Ortodonție - Universitatea din Viena',
        'Certificare Invisalign, Damon System'
      ],
      image: '/images/team/dr-mihai-alexandrescu.jpg'
    },
    {
      name: 'Dr. Elena Ionescu',
      position: 'Medic Stomatolog',
      specialization: 'Endodonție, Parodontologie',
      experience: '10+ ani experiență',
      education: [
        'Universitatea de Medicină și Farmacie Carol Davila',
        'Specializare Endodonție - Universitatea din Berlin',
        'Certificare Microscope Dentistry'
      ],
      image: '/images/team/dr-elena-ionescu.jpg'
    }
  ]

  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Serviciile Noastre</h2>
            <p className="text-large max-w-3xl mx-auto">
              Oferim o gamă completă de servicii stomatologice moderne, 
              folosind tehnologia de ultimă generație și materiale de calitate superioară.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

          <div className="text-center mt-12">
            <a href="/servicii" className="btn-primary">
              Vezi Toate Serviciile
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">De Ce Să Ne Alegi?</h2>
              <p className="text-large mb-8">
                La ABT Dental, ne mândrim cu experiența noastră de peste 15 ani 
                în stomatologie modernă și cu abordarea noastră centrată pe pacient.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Tehnologie Modernă</h3>
                    <p className="text-neutral-600">
                      Folosim echipamente de ultimă generație pentru tratamente precise și confortabile.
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
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Echipa Expertă</h3>
                    <p className="text-neutral-600">
                      Doctorii noștri sunt specializați în diverse domenii ale stomatologiei moderne.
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
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Locație Centrală</h3>
                    <p className="text-neutral-600">
                      Cabinetul nostru este situat în centrul Bucureștiului, cu acces ușor și parcare disponibilă.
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
                  <p className="text-primary-400 font-medium">Interior Clinică Modernă</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Innovation Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Tehnologie și Inovație</h2>
            <p className="text-large max-w-3xl mx-auto">
              Folosim cele mai moderne tehnologii și echipamente pentru a-ți oferi tratamente precise, 
              confortabile și cu rezultate durabile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                <svg className="w-10 h-10 text-primary-500 group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Imaging 3D CBCT</h3>
              <p className="text-neutral-600">
                Tehnologie de imagistică 3D pentru diagnosticul precis și planificarea tratamentelor cu rezultate vizibile înainte de intervenție.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                <svg className="w-10 h-10 text-primary-500 group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Microscop Operator</h3>
              <p className="text-neutral-600">
                Microscop operator pentru tratamente endodontice de precizie maximă, permițând salvarea dinților considerați irecuperabili.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                <svg className="w-10 h-10 text-primary-500 group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Laser Dentar</h3>
              <p className="text-neutral-600">
                Tehnologie laser pentru tratamente minim invazive, cu recuperare rapidă și confort maxim pentru pacienți.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                <svg className="w-10 h-10 text-primary-500 group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">CAD/CAM Dentistry</h3>
              <p className="text-neutral-600">
                Tehnologie CAD/CAM pentru crearea de proteze dentare și fațete cu precizie perfectă și aspect natural.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                <svg className="w-10 h-10 text-primary-500 group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Sedare Conștientă</h3>
              <p className="text-neutral-600">
                Opțiuni de sedare conștientă pentru pacienții anxioși, oferind confort maxim în timpul tratamentelor.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                <svg className="w-10 h-10 text-primary-500 group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Sterilizare Avansată</h3>
              <p className="text-neutral-600">
                Sisteme de sterilizare de ultimă generație pentru siguranța maximă și prevenirea infecțiilor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Echipa Noastră</h2>
            <p className="text-large max-w-3xl mx-auto">
              Cunoaște echipa de specialiști care îți va oferi cea mai bună îngrijire stomatologică.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamMember
                key={member.name}
                name={member.name}
                position={member.position}
                specialization={member.specialization}
                experience={member.experience}
                education={member.education}
                image={member.image}
                delay={index * 0.1}
              />
            ))}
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
            Programează-ți consultația gratuită și descoperă cum poți avea un zâmbet perfect și sănătos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact#programare" className="bg-white text-primary-500 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Programează Consultația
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
