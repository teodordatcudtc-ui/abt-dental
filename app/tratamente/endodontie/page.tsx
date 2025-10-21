import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Endodonție - ABT Dental București | Tratament Canal Radicular, Microscop',
  description: 'Endodonție avansată la ABT Dental București: tratament canal radicular cu microscop operator, fără durere, garanție 5 ani. Salvează dinții considerați irecuperabili!',
  openGraph: {
    title: 'Endodonție Avansată - ABT Dental București',
    description: 'Tratament canal radicular cu microscop operator și tehnologii moderne. Fără durere, garanție 5 ani.',
    images: ['/images/endodontie-og.jpg'],
  },
}

export default function EndodontiePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6">
              <span className="text-primary-500">Endodonție</span> Avansată
            </h1>
            <p className="text-large text-neutral-600 mb-8">
              Tratamentul canalului radicular cu microscop operator și tehnologii moderne. 
              Salvează dinții considerați irecuperabili cu proceduri fără durere și garanție extinsă.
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

      {/* What is Endodontics */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Ce Este Endodonția?</h2>
              <div className="space-y-6 text-neutral-600">
                <p className="text-lg">
                  Endodonția este specialitatea stomatologică care se ocupă de tratamentul 
                  canalului radicular al dinților, cunoscut popular ca "tratamentul nervului".
                </p>
                <p>
                  Când pulpa dentară (nervul) este infectată sau inflamată din cauza cariilor 
                  profunde, traumelor sau altor probleme, este necesar să se elimine țesutul 
                  afectat și să se sigileze canalul pentru a salva dintele.
                </p>
                <p>
                  La ABT Dental folosim microscopul operator și tehnologii de ultimă generație 
                  pentru a realiza tratamente endodontice de precizie maximă, salvând dinții 
                  care ar fi fost altfel extrași.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-32 h-32 text-primary-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <p className="text-primary-400 font-medium">Microscop Operator</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* When is Endodontic Treatment Needed */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Când Este Necesar Tratamentul Endodontic?</h2>
            <p className="text-large max-w-3xl mx-auto">
              Tratamentul endodontic este necesar când pulpa dentară este afectată de infecții 
              sau inflamații care nu pot fi tratate prin alte metode.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Durere Intensă</h3>
              <p className="text-neutral-600">
                Durere severă și persistentă la dinte, mai ales la mestecare sau la contactul cu temperaturi extreme.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Sensibilitate Extinsă</h3>
              <p className="text-neutral-600">
                Sensibilitate la cald și rece care persistă chiar și după eliminarea stimulului.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Schimbare Culoare</h3>
              <p className="text-neutral-600">
                Întunecarea dințelui sau apariția unei culori gri-albăstruie, indicând moartea pulpei.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Abces Dentar</h3>
              <p className="text-neutral-600">
                Formarea unui abces la rădăcina dințelui, cu umflături și posibilă secreție de puroi.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Traumatisme</h3>
              <p className="text-neutral-600">
                Leziuni cauzate de accidente sau lovituri care au afectat pulpa dentară.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Carii Profunde</h3>
              <p className="text-neutral-600">
                Carii care au ajuns la pulpa dentară și nu mai pot fi tratate prin obturații simple.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Tehnologia Folosită</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Microscop Operator</h3>
                    <p className="text-neutral-600">
                      Folosim microscopul operator pentru a vedea detaliile canalului radicular 
                      și a realiza tratamente de precizie maximă.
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
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Gutaperca Calcinată</h3>
                    <p className="text-neutral-600">
                      Folosim gutaperca calcinată pentru sigilarea canalului, 
                      asigurând o protecție durabilă împotriva reinfecțiilor.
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
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Anestezie Modernă</h3>
                    <p className="text-neutral-600">
                      Folosim tehnici moderne de anestezie pentru a asigura un confort maxim 
                      în timpul procedurii.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Sterilizare Avansată</h3>
                    <p className="text-neutral-600">
                      Proceduri riguroase de sterilizare pentru a preveni reinfecțiile 
                      și a asigura siguranța tratamentului.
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
                  <p className="text-primary-400 font-medium">Tehnologie Modernă</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Procesul de Tratament</h2>
            <p className="text-large max-w-3xl mx-auto">
              Tratamentul endodontic se desfășoară în mai multe etape, fiecare fiind 
              planificată cu atenție pentru rezultate optime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Diagnostic și Planificare</h3>
              <p className="text-neutral-600">
                Examinăm dintele și realizăm radiografii pentru a evalua starea canalului radicular.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Anestezie și Acces</h3>
              <p className="text-neutral-600">
                Aplicăm anestezie locală și creăm accesul la canalul radicular prin coroana dințelui.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Curățare și Dezinfectare</h3>
              <p className="text-neutral-600">
                Eliminăm pulpa infectată și curățăm canalul radicular cu instrumente specializate.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Sigilare și Restaurare</h3>
              <p className="text-neutral-600">
                Sigilăm canalul cu gutaperca calcinată și restauram coroana dințelui.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-white mb-6">
            Ai Nevoie de Tratament Endodontic?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Programează-ți o consultație urgentă pentru endodonție și salvează dinții 
            considerați irecuperabili cu tehnologiile noastre moderne.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact#programare" className="bg-white text-primary-500 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Programează Consultația Urgentă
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
