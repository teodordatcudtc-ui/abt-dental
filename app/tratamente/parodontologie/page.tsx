import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Parodontologie - ABT Dental București | Tratament Gingivită, Laser',
  description: 'Parodontologie la ABT Dental București: tratament gingivită, regenerare țesuturi cu laser, plasma bogată în trombocite. Previne pierderea dinților!',
  openGraph: {
    title: 'Parodontologie - ABT Dental București',
    description: 'Tratament gingivită și parodontită cu laser, regenerare țesuturi și plasma bogată în trombocite. Previne pierderea dinților.',
    images: ['/images/parodontologie-og.jpg'],
  },
}

export default function ParodontologiePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6">
              <span className="text-primary-500">Parodontologie</span>
            </h1>
            <p className="text-large text-neutral-600 mb-8">
              Tratamentul bolilor parodontale cu laser terapie și regenerarea țesuturilor de susținere. 
              Previne pierderea dinților și îmbunătățește sănătatea gingiilor.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact#programare" className="btn-primary">
                Programează Consultația
              </a>
              <a href="tel:+40721234567" className="btn-secondary">
                Sună: +40 721 234 567
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What is Periodontics */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Ce Este Parodontologia?</h2>
              <div className="space-y-6 text-neutral-600">
                <p className="text-lg">
                  Parodontologia este specialitatea stomatologică care se ocupă de diagnosticul, 
                  tratamentul și prevenirea bolilor parodontale - afecțiunile care afectează 
                  țesuturile de susținere ale dinților.
                </p>
                <p>
                  Bolile parodontale sunt cauza principală de pierdere a dinților la adulți, 
                  dar pot fi prevenite și tratate cu succes prin îngrijirea corespunzătoare 
                  și tratamente specializate.
                </p>
                <p>
                  La ABT Dental folosim tehnologii moderne precum laserul dentar și plasma 
                  bogată în trombocite pentru a trata eficient bolile parodontale și a 
                  regenera țesuturile afectate.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-32 h-32 text-primary-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <p className="text-primary-400 font-medium">Tratament Laser</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stages of Periodontal Disease */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Stadiile Bolii Parodontale</h2>
            <p className="text-large max-w-3xl mx-auto">
              Boala parodontală evoluează în mai multe stadii, fiecare necesitând 
              un tratament specific pentru a preveni pierderea dinților.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-green-500">1</span>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Gingivită</h3>
              <p className="text-neutral-600 mb-4">
                Inflamația gingiilor, caracterizată prin roșeață, umflături și sângerare la periaj.
              </p>
              <ul className="text-sm text-neutral-600 space-y-1">
                <li>• Gingii roșii și umflate</li>
                <li>• Sângerare la periaj</li>
                <li>• Halenă urâtă</li>
                <li>• Reversibilă cu îngrijire</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-yellow-500">2</span>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Parodontită Ușoară</h3>
              <p className="text-neutral-600 mb-4">
                Distrugerea ușoară a țesuturilor de susținere, cu formarea de buzunare parodontale.
              </p>
              <ul className="text-sm text-neutral-600 space-y-1">
                <li>• Buzunare 3-4mm</li>
                <li>• Pierdere ușoară de os</li>
                <li>• Mobilitate ușoară</li>
                <li>• Tratament non-chirurgical</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-orange-500">3</span>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Parodontită Moderată</h3>
              <p className="text-neutral-600 mb-4">
                Distrugerea moderată a țesuturilor de susținere, cu buzunare parodontale mai profunde.
              </p>
              <ul className="text-sm text-neutral-600 space-y-1">
                <li>• Buzunare 4-6mm</li>
                <li>• Pierdere moderată de os</li>
                <li>• Mobilitate moderată</li>
                <li>• Tratament complex</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-red-500">4</span>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Parodontită Avansată</h3>
              <p className="text-neutral-600 mb-4">
                Distrugerea severă a țesuturilor de susținere, cu risc mare de pierdere a dinților.
              </p>
              <ul className="text-sm text-neutral-600 space-y-1">
                <li>• Buzunare &gt;6mm</li>
                <li>• Pierdere severă de os</li>
                <li>• Mobilitate severă</li>
                <li>• Tratament chirurgical</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Options */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Opțiuni de Tratament</h2>
            <p className="text-large max-w-3xl mx-auto">
              Oferim diverse opțiuni de tratament parodontal, adaptate stadiului bolii 
              și nevoilor individuale ale fiecărui pacient.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4 text-center">Detartraj și Curățare</h3>
              <p className="text-neutral-600 mb-6">
                Eliminarea plăcii bacteriene și tartrului de pe suprafețele dentare și sub gingie.
              </p>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Ultrasonice moderne
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Fără durere
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Rezultate imediate
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4 text-center">Tratament Laser</h3>
              <p className="text-neutral-600 mb-6">
                Tratamentul gingiilor cu laser pentru dezinfectare, regenerare și vindecare rapidă.
              </p>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Minim invaziv
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Fără sângerare
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Vindecare rapidă
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4 text-center">Regenerare Țesuturi</h3>
              <p className="text-neutral-600 mb-6">
                Regenerarea țesuturilor de susținere folosind plasma bogată în trombocite.
              </p>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Plasma bogată în trombocite
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Stimulare vindecare
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Rezultate durabile
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Prevention */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Prevenirea Bolilor Parodontale</h2>
            <p className="text-large max-w-3xl mx-auto">
              Prevenirea este cheia pentru a menține sănătatea parodontală și a evita 
              pierderea dinților pe termen lung.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Periaj Regulat</h3>
              <p className="text-neutral-600">
                Periaj de două ori pe zi cu periuță electrică și pastă cu fluor pentru 
                eliminarea plăcii bacteriene.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Ață Dentară</h3>
              <p className="text-neutral-600">
                Folosirea aței dentare zilnic pentru curățarea spațiilor interdentare 
                unde periuța nu poate ajunge.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Control Regulat</h3>
              <p className="text-neutral-600">
                Vizite regulate la dentist pentru control și curățare profesională 
                pentru a preveni acumularea tartrului.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Dietă Sănătoasă</h3>
              <p className="text-neutral-600">
                O dietă echilibrată, bogată în vitamine și minerale, și evitarea 
                zahărului pentru sănătatea parodontală.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-white mb-6">
            Ai Probleme cu Gingiile?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Programează-ți o consultație pentru parodontologie și descoperă cum putem 
            îți îmbunătăți sănătatea parodontală cu tratamentele noastre moderne.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact#programare" className="bg-white text-primary-500 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Programează Consultația
            </a>
            <a href="tel:+40721234567" className="border-2 border-white text-white hover:bg-white hover:text-primary-500 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
              Sună Acum: +40 721 234 567
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
