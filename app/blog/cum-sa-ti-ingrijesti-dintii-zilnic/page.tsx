import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cum Să Îți Îngrijești Dinții Zilnic: Ghid Complet - ABT Dental',
  description: 'Descoperă cele mai importante pași pentru o îngrijire dentară optimă zilnică. Ghid complet cu sfaturi profesionale de la ABT Dental București.',
  openGraph: {
    title: 'Cum Să Îți Îngrijești Dinții Zilnic: Ghid Complet',
    description: 'Sfaturi profesionale pentru îngrijirea zilnică a dinților. Ghid complet cu pași esențiali pentru un zâmbet sănătos.',
    images: ['/images/blog/ingrijire-dentara-zilnica.jpg'],
    type: 'article',
    publishedTime: '2024-12-15T10:00:00Z',
    authors: ['ABT Dental'],
  },
}

export default function BlogPostPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Cum Să Îți Îngrijești Dinții Zilnic: Ghid Complet",
    "description": "Descoperă cele mai importante pași pentru o îngrijire dentară optimă zilnică. Ghid complet cu sfaturi profesionale de la ABT Dental București.",
    "image": "https://abt-dental.ro/images/blog/ingrijire-dentara-zilnica.jpg",
    "author": {
      "@type": "Organization",
      "name": "ABT Dental",
      "url": "https://abt-dental.ro"
    },
    "publisher": {
      "@type": "Organization",
      "name": "ABT Dental",
      "logo": {
        "@type": "ImageObject",
        "url": "https://abt-dental.ro/logo.png"
      }
    },
    "datePublished": "2024-12-15T10:00:00Z",
    "dateModified": "2024-12-15T10:00:00Z",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://abt-dental.ro/blog/cum-sa-ti-ingrijesti-dintii-zilnic"
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main>
        <article className="pt-24 pb-16">
          <div className="container-custom max-w-4xl mx-auto">
            {/* Header */}
            <header className="mb-12">
              <div className="flex items-center text-sm text-neutral-500 mb-4">
                <span>Îngrijire Dentară</span>
                <span className="mx-2">•</span>
                <time dateTime="2024-12-15">15 Decembrie 2024</time>
                <span className="mx-2">•</span>
                <span>5 min citire</span>
              </div>
              
              <h1 className="heading-1 mb-6">
                Cum Să Îți Îngrijești Dinții Zilnic: Ghid Complet
              </h1>
              
              <p className="text-xl text-neutral-600 leading-relaxed">
                Descoperă cele mai importante pași pentru o îngrijire dentară optimă zilnică 
                și cum să previ cariile și bolile parodontale cu tehnici simple și eficiente.
              </p>
            </header>

            {/* Featured Image */}
            <div className="mb-12">
              <div className="w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-32 h-32 text-primary-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <p className="text-primary-400 font-medium">Îngrijire Dentară Zilnică</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-neutral-700 mb-6">
                O îngrijire dentară zilnică corectă este fundamentul unui zâmbet sănătos și frumos. 
                În acest ghid complet, îți vom arăta pașii esențiali pentru a-ți menține dinții 
                în perfectă stare și a preveni problemele dentare comune.
              </p>

              <h2 className="text-2xl font-semibold text-neutral-900 mb-4 mt-8">
                1. Periajul Corect - Fundația Îngrijirii Dentare
              </h2>
              
              <p className="text-neutral-700 mb-4">
                Periajul este cel mai important pas în îngrijirea zilnică a dinților. Iată cum să faci 
                periajul corect:
              </p>

              <ul className="list-disc list-inside text-neutral-700 mb-6 space-y-2">
                <li><strong>Frecvența:</strong> De două ori pe zi, dimineața și seara</li>
                <li><strong>Durata:</strong> Minimum 2 minute de periaj</li>
                <li><strong>Tehnica:</strong> Mișcări circulare mici, nu orizontale</li>
                <li><strong>Presiunea:</strong> Ușoară, fără să forțezi</li>
                <li><strong>Suprafețele:</strong> Toate suprafețele dinților, inclusiv cele interioare</li>
              </ul>

              <h2 className="text-2xl font-semibold text-neutral-900 mb-4 mt-8">
                2. Alegerea Periuței și Pastei Dentare
              </h2>

              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Periuța Dentară
              </h3>
              <p className="text-neutral-700 mb-4">
                Alege o periuță cu mărimea capului potrivită pentru gura ta și cu perișori moi sau medii. 
                Periuțele electrice sunt de asemenea o opțiune excelentă, oferind o curățare mai eficientă.
              </p>

              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Pasta Dentară
              </h3>
              <p className="text-neutral-700 mb-4">
                Folosește o pastă dentară cu fluor, care ajută la întărirea smalțului și prevenirea cariilor. 
                Cantitatea recomandată este de mărimea unui bob de mazăre.
              </p>

              <h2 className="text-2xl font-semibold text-neutral-900 mb-4 mt-8">
                3. Ața Dentară - Pasul Uităt dar Esențial
              </h2>

              <p className="text-neutral-700 mb-4">
                Ața dentară este esențială pentru curățarea spațiilor interdentare unde periuța nu poate ajunge. 
                Folosește ața dentară o dată pe zi, preferabil seara înainte de culcare.
              </p>

              <div className="bg-primary-50 border-l-4 border-primary-500 p-6 mb-6">
                <h4 className="text-lg font-semibold text-primary-900 mb-2">Sfat Profesional</h4>
                <p className="text-primary-800">
                  Dacă ai dificultăți cu ața dentară tradițională, încearcă ața dentară cu mâner 
                  sau interdental brushes pentru spațiile mai mari între dinți.
                </p>
              </div>

              <h2 className="text-2xl font-semibold text-neutral-900 mb-4 mt-8">
                4. Apa de Gură - Completarea Curățării
              </h2>

              <p className="text-neutral-700 mb-4">
                Apa de gură cu fluor poate fi o completare utilă la rutina zilnică, dar nu înlocuiește 
                periajul și ața dentară. Alege o apă de gură fără alcool pentru a evita uscarea gurii.
              </p>

              <h2 className="text-2xl font-semibold text-neutral-900 mb-4 mt-8">
                5. Alimentația și Sănătatea Dentară
              </h2>

              <p className="text-neutral-700 mb-4">
                Ceea ce mănânci are un impact direct asupra sănătății dinților tăi:
              </p>

              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Alimente Benefice
              </h3>
              <ul className="list-disc list-inside text-neutral-700 mb-4 space-y-1">
                <li>Lapte și produse lactate (calciu pentru dinți)</li>
                <li>Fructe și legume proaspete (vitamine și minerale)</li>
                <li>Apă (hidratare și curățare naturală)</li>
                <li>Alimente bogate în fibre (stimulează salivarea)</li>
              </ul>

              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Alimente de Evitat
              </h3>
              <ul className="list-disc list-inside text-neutral-700 mb-4 space-y-1">
                <li>Zahăr și dulciuri (cauzează carii)</li>
                <li>Băuturi acide (erodează smalțul)</li>
                <li>Alimente lipicioase (rămân pe dinți)</li>
                <li>Băuturi colorate (patinează dinții)</li>
              </ul>

              <h2 className="text-2xl font-semibold text-neutral-900 mb-4 mt-8">
                6. Rutina Zilnică Recomandată
              </h2>

              <div className="bg-neutral-50 rounded-2xl p-6 mb-6">
                <h4 className="text-lg font-semibold text-neutral-900 mb-4">Dimineața</h4>
                <ol className="list-decimal list-inside text-neutral-700 space-y-2">
                  <li>Periaj cu pastă cu fluor (2 minute)</li>
                  <li>Clătire cu apă de gură (opțional)</li>
                  <li>Mic dejun sănătos</li>
                </ol>

                <h4 className="text-lg font-semibold text-neutral-900 mb-4 mt-6">Seara</h4>
                <ol className="list-decimal list-inside text-neutral-700 space-y-2">
                  <li>Ața dentară între toți dinții</li>
                  <li>Periaj cu pastă cu fluor (2 minute)</li>
                  <li>Clătire cu apă de gură (opțional)</li>
                </ol>
              </div>

              <h2 className="text-2xl font-semibold text-neutral-900 mb-4 mt-8">
                7. Când Să Vizitezi Dentistul
              </h2>

              <p className="text-neutral-700 mb-4">
                Chiar cu o îngrijire zilnică perfectă, este esențial să vizitezi dentistul regulat:
              </p>

              <ul className="list-disc list-inside text-neutral-700 mb-6 space-y-2">
                <li><strong>Control de rutină:</strong> La fiecare 6 luni</li>
                <li><strong>Curățare profesională:</strong> La fiecare 6-12 luni</li>
                <li><strong>Probleme acute:</strong> Durere, sângerare, sensibilitate</li>
                <li><strong>Prevenție:</strong> Pentru a detecta problemele în stadiul incipient</li>
              </ul>

              <h2 className="text-2xl font-semibold text-neutral-900 mb-4 mt-8">
                Concluzie
              </h2>

              <p className="text-neutral-700 mb-6">
                O îngrijire dentară zilnică corectă este investiția cea mai bună pe care o poți face 
                pentru sănătatea dinților tăi. Urmând acești pași simpli dar importanți, vei putea 
                menține un zâmbet sănătos și frumos pentru mulți ani.
              </p>

              <div className="bg-primary-500 text-white rounded-2xl p-6 mb-8">
                <h3 className="text-xl font-semibold mb-3">Ai Nevoie de Ajutor?</h3>
                <p className="mb-4">
                  Dacă ai întrebări despre îngrijirea dentară sau vrei să programezi o consultație, 
                  echipa noastră de specialiști este aici să te ajute.
                </p>
                <a 
                  href="/contact#programare" 
                  className="bg-white text-primary-500 hover:bg-neutral-100 font-semibold py-2 px-6 rounded-lg transition-colors duration-200 inline-block"
                >
                  Programează Consultația
                </a>
              </div>
            </div>

            {/* Author Info */}
            <div className="border-t border-neutral-200 pt-8 mt-12">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-neutral-900">ABT Dental</h4>
                  <p className="text-neutral-600">
                    Cabinet stomatologic modern din București, oferind servicii complete de 
                    implantologie, ortodonție și estetică dentală.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
