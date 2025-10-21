import { Metadata } from 'next'
import TeamMember from '@/components/TeamMember'

export const metadata: Metadata = {
  title: 'Despre ABT Dental - Cabinet Stomatologic București | Experiență și Misiune',
  description: 'Descoperă povestea ABT Dental: cabinet stomatologic modern din București cu peste 15 ani de experiență în stomatologie, echipă expertă și tehnologie de ultimă generație.',
  openGraph: {
    title: 'Despre ABT Dental - Cabinet Stomatologic București',
    description: 'Peste 15 ani de experiență în stomatologie modernă, echipă expertă și tehnologie de ultimă generație.',
    images: ['/images/despre-og.jpg'],
  },
}

export default function DesprePage() {
  const values = [
    {
      title: 'Calitate Superioară',
      description: 'Folosim doar materiale și tehnologii de cea mai înaltă calitate pentru a-ți oferi rezultate durabile și estetice.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      )
    },
    {
      title: 'Pacientul În Centru',
      description: 'Fiecare tratament este personalizat în funcție de nevoile și așteptările tale, pentru un confort maxim.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
      )
    },
    {
      title: 'Inovație Constanță',
      description: 'Investim continuu în tehnologii noi și formare profesională pentru a oferi cele mai moderne tratamente.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      )
    },
    {
      title: 'Transparență Totală',
      description: 'Îți explicăm în detaliu fiecare procedură, costurile și opțiunile disponibile pentru o decizie informată.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      )
    }
  ]

  const achievements = [
    { number: '15+', label: 'Ani de Experiență' },
    { number: '5000+', label: 'Pacienți Mulțumiți' },
    { number: '100%', label: 'Satisfacție Pacienți' },
    { number: '24/7', label: 'Urgențe Disponibile' }
  ]

  const teamMembers = [
    {
      name: 'Dr. Ana Maria Popescu',
      position: 'Medic Stomatolog Principal',
      specialization: 'Implantologie, Chirurgie Orală',
      experience: '15+ ani experiență',
      education: [
        'Universitatea de Medicină și Farmacie Carol Davila, București',
        'Specializare Implantologie - Universitatea din Zurich, Elveția',
        'Certificare Straumann, Nobel Biocare',
        'Membru Asociația Română de Implantologie',
        'Cursuri de perfecționare în chirurgie orală - Viena, Austria'
      ],
      image: '/images/team/dr-ana-popescu.jpg',
      description: 'Dr. Ana Maria Popescu este specialistul nostru principal în implantologie și chirurgie orală. Cu peste 15 ani de experiență, a realizat peste 2000 de implanturi cu succes. Este recunoscută pentru abordarea sa meticuloasă și pentru utilizarea tehnologiilor de ultimă generație.'
    },
    {
      name: 'Dr. Mihai Alexandrescu',
      position: 'Medic Stomatolog',
      specialization: 'Ortodonție, Estetică Dentară',
      experience: '12+ ani experiență',
      education: [
        'Universitatea de Medicină și Farmacie Carol Davila, București',
        'Specializare Ortodonție - Universitatea din Viena, Austria',
        'Certificare Invisalign, Damon System',
        'Membru Asociația Română de Ortodonție',
        'Cursuri de perfecționare în estetică dentală - Milano, Italia'
      ],
      image: '/images/team/dr-mihai-alexandrescu.jpg',
      description: 'Dr. Mihai Alexandrescu este specialistul nostru în ortodonție și estetică dentală. Cu o experiență de 12 ani, a ajutat sute de pacienți să obțină zâmbete perfecte. Este expert în tratamentele Invisalign și în designul digital al zâmbetului.'
    },
    {
      name: 'Dr. Elena Ionescu',
      position: 'Medic Stomatolog',
      specialization: 'Endodonție, Parodontologie',
      experience: '10+ ani experiență',
      education: [
        'Universitatea de Medicină și Farmacie Carol Davila, București',
        'Specializare Endodonție - Universitatea din Berlin, Germania',
        'Certificare Microscope Dentistry',
        'Membru Asociația Română de Endodonție',
        'Cursuri de perfecționare în parodontologie - Paris, Franța'
      ],
      image: '/images/team/dr-elena-ionescu.jpg',
      description: 'Dr. Elena Ionescu este specialistul nostru în endodonție și parodontologie. Cu 10 ani de experiență, este expertă în salvarea dinților considerați irecuperabili folosind microscopul operator și tehnici moderne de tratament.'
    }
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6">
              Despre <span className="text-primary-500">ABT Dental</span>
            </h1>
            <p className="text-large text-neutral-600 mb-8">
              Peste 15 ani de experiență în stomatologie modernă, dedicăm fiecare zi 
              îmbunătățirii sănătății dentare și a zâmbetului pacienților noștri.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Povestea Noastră</h2>
              <div className="space-y-6 text-neutral-600">
                <p className="text-lg">
                  ABT Dental a fost înființat în 2008 cu o viziune clară: să oferim 
                  servicii stomatologice de cea mai înaltă calitate într-un mediu modern, 
                  confortabil și centrat pe pacient.
                </p>
                <p>
                  De-a lungul anilor, am crescut și ne-am dezvoltat constant, investind 
                  în tehnologii de ultimă generație și formarea continuă a echipei noastre. 
                  Astăzi, suntem mândri să fim unul dintre cabinetele stomatologice 
                  de referință din București.
                </p>
                <p>
                  Misiunea noastră este să îmbunătățim calitatea vieții pacienților noștri 
                  prin servicii stomatologice excelente, într-un mediu sigur și confortabil, 
                  folosind cele mai moderne tehnologii și tehnici.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-32 h-32 text-primary-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <p className="text-primary-400 font-medium">Interior Cabinet Modern</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Valorile Noastre</h2>
            <p className="text-large max-w-3xl mx-auto">
              Ghidăm fiecare decizie și acțiune prin valorile care ne definesc ca echipă și ca cabinet stomatologic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="text-primary-500">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-neutral-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Rezultatele Noastre</h2>
            <p className="text-large max-w-3xl mx-auto">
              Cifrele vorbesc de la sine - suntem mândri de rezultatele obținute 
              și de încrederea pe care pacienții noștri o acordă serviciilor noastre.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.label}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">
                  {achievement.number}
                </div>
                <div className="text-neutral-600 font-medium">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Doctorii Noștri</h2>
            <p className="text-large max-w-3xl mx-auto">
              O echipă de specialiști cu experiență vastă în diverse domenii ale stomatologiei moderne.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={member.name} className="flex flex-col space-y-4 h-full">
                <TeamMember
                  name={member.name}
                  position={member.position}
                  specialization={member.specialization}
                  experience={member.experience}
                  education={member.education}
                  image={member.image}
                  delay={index * 0.1}
                />
                <div className="bg-white rounded-xl p-6 shadow-lg flex-1 flex flex-col">
                  <p className="text-neutral-600 text-sm leading-relaxed flex-1">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div
              className="bg-white rounded-2xl p-8 shadow-lg animate-fade-in-up"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-neutral-900 mb-4">Misiunea Noastră</h3>
              <p className="text-neutral-600 leading-relaxed">
                Să oferim servicii stomatologice de cea mai înaltă calitate, 
                folosind tehnologii moderne și abordări personalizate, pentru a îmbunătăți 
                sănătatea dentară și calitatea vieții pacienților noștri. Ne angajăm să 
                creăm un mediu sigur, confortabil și centrat pe nevoile fiecărui pacient.
              </p>
            </div>

            <div
              className="bg-white rounded-2xl p-8 shadow-lg animate-fade-in-up"
            >
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-secondary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-neutral-900 mb-4">Viziunea Noastră</h3>
              <p className="text-neutral-600 leading-relaxed">
                Să devenim liderul în stomatologia modernă din România, recunoscut pentru 
                inovație, calitate și satisfacția pacienților. Vrem să setăm standarde noi 
                în domeniul serviciilor stomatologice și să inspirăm încredere prin 
                rezultatele excepționale pe care le obținem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Tehnologie și Inovație</h2>
            <p className="text-large max-w-3xl mx-auto">
              Investim continuu în cele mai moderne tehnologii pentru a-ți oferi 
              tratamente precise, confortabile și cu rezultate durabile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              className="bg-white rounded-2xl p-6 shadow-lg text-center animate-fade-in-up"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Imaging 3D CBCT</h3>
              <p className="text-neutral-600">
                Tehnologie de imagistică 3D pentru diagnosticul precis și planificarea tratamentelor.
              </p>
            </div>

            <div
              className="bg-white rounded-2xl p-6 shadow-lg text-center animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Microscop Operator</h3>
              <p className="text-neutral-600">
                Microscop operator pentru tratamente endodontice de precizie maximă.
              </p>
            </div>

            <div
              className="bg-white rounded-2xl p-6 shadow-lg text-center animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Laser Dentar</h3>
              <p className="text-neutral-600">
                Tehnologie laser pentru tratamente minim invazive și recuperare rapidă.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-white mb-6">
            Vrei Să Ne Cunoaștem Mai Bine?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Programează-ți o consultație gratuită și descoperă cum putem îmbunătăți 
            sănătatea și aspectul dinților tăi cu serviciile noastre profesionale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact#programare" className="bg-white text-primary-500 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Programează Consultația Gratuită
            </a>
            <a href="/servicii" className="border-2 border-white text-white hover:bg-white hover:text-primary-500 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
              Vezi Serviciile Noastre
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
