import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Implantologie Dentară - ABT Dental București | Implanturi Dentare Premium',
  description: 'Implantologie dentală de calitate superioară la ABT Dental București. Implanturi dentare Straumann, planificare 3D CBCT, garanție 10 ani. Programează consultația!',
  openGraph: {
    title: 'Implantologie Dentară - ABT Dental București',
    description: 'Implanturi dentare premium cu tehnologie 3D CBCT și garanție 10 ani. Experiență de peste 15 ani în implantologie.',
    images: ['/images/implantologie-og.jpg'],
  },
}

export default function ImplantologiePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6">
              <span className="text-primary-500">Implantologie</span> Dentară
            </h1>
            <p className="text-large text-neutral-600 mb-8">
              Înlocuiește dinții lipsă cu implanturi dentare de calitate superioară. 
              Folosim tehnologia 3D CBCT și materiale premium pentru rezultate durabile și naturale.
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

      {/* What is Implantology */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Ce Este Implantologia Dentară?</h2>
              <div className="space-y-6 text-neutral-600">
                <p className="text-lg">
                  Implantologia dentală este specialitatea care se ocupă de înlocuirea dinților lipsă 
                  prin inserarea unor implanturi dentare în osul maxilar sau mandibular.
                </p>
                <p>
                  Implanturile dentare sunt șuruburi din titan pur care se integrează perfect în os, 
                  servind ca rădăcini artificiale pentru dinții noi. Acestea oferă o soluție durabilă, 
                  estetică și funcțională pentru înlocuirea dinților lipsă.
                </p>
                <p>
                  La ABT Dental folosim doar implanturi de calitate superioară de la producători 
                  recunoscuți internațional, cum ar fi Straumann și Nobel Biocare, garantând 
                  rezultate optime și durabilitate pe termen lung.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-32 h-32 text-primary-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <p className="text-primary-400 font-medium">Implant Dentar Modern</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Avantajele Implanturilor Dentare</h2>
            <p className="text-large max-w-3xl mx-auto">
              Implanturile dentare oferă numeroase avantaje față de alte metode de înlocuire a dinților.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Durabilitate Maximă</h3>
              <p className="text-neutral-600">
                Implanturile pot dura o viață întreagă cu îngrijirea corespunzătoare, 
                oferind o soluție permanentă pentru dinții lipsă.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Aspect Natural</h3>
              <p className="text-neutral-600">
                Implanturile arată și se simt exact ca dinții naturali, 
                oferind un aspect estetic perfect și o funcționalitate optimă.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Confort Maxim</h3>
              <p className="text-neutral-600">
                Nu necesită adezivi sau griji legate de stabilitate. 
                Poți mânca, vorbi și zâmbi cu încredere deplină.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Protecție Osului</h3>
              <p className="text-neutral-600">
                Implanturile previne atrofia osoasă care apare după pierderea dinților, 
                menținând structura facială naturală.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Îngrijire Simplă</h3>
              <p className="text-neutral-600">
                Se îngrijesc exact ca dinții naturali - cu periaj regulat, 
                ață dentară și vizite periodice la dentist.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Garanție Extinsă</h3>
              <p className="text-neutral-600">
                Oferim garanție de 10 ani pentru implanturi, demonstrând încrederea 
                noastră în calitatea tratamentelor oferite.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-6">Procesul de Tratament</h2>
            <p className="text-large max-w-3xl mx-auto">
              Tratamentul cu implanturi dentare se desfășoară în mai multe etape, 
              fiecare fiind planificată cu atenție pentru rezultate optime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Consultație și Planificare</h3>
              <p className="text-neutral-600">
                Examinăm starea dinților și osului, realizăm imagistică 3D CBCT 
                și planificăm tratamentul personalizat.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Inserarea Implantului</h3>
              <p className="text-neutral-600">
                Inserăm implantul în osul maxilar sau mandibular într-o procedură 
                minim invazivă și fără durere.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Perioada de Integrare</h3>
              <p className="text-neutral-600">
                Implantul se integrează în os într-o perioadă de 3-6 luni, 
                în funcție de cazul individual.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Plasarea Dintelui</h3>
              <p className="text-neutral-600">
                După integrare, plasăm dintul artificial pe implant, 
                finalizând tratamentul cu un rezultat perfect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="section-padding bg-neutral-50">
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
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Imaging 3D CBCT</h3>
                    <p className="text-neutral-600">
                      Folosim tehnologia CBCT pentru planificarea precisă a poziției implantului 
                      și evaluarea calității osului.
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
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Implanturi Premium</h3>
                    <p className="text-neutral-600">
                      Folosim doar implanturi de la producători recunoscuți internațional 
                      precum Straumann și Nobel Biocare.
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
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">Proceduri Minim Invazive</h3>
                    <p className="text-neutral-600">
                      Folosim tehnici moderne pentru a minimiza durerea și timpul de recuperare, 
                      oferind o experiență confortabilă.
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

      {/* CTA Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-white mb-6">
            Vrei Să Îți Înlocuiești Dinții Lipsă?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Programează-ți o consultație gratuită pentru implantologie și descoperă 
            cum putem îți restaura zâmbetul cu implanturi dentare de calitate superioară.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact#programare" className="bg-white text-primary-500 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Programează Consultația Gratuită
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
