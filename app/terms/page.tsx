import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Termeni și Condiții - ABT Dental București | Regulament Servicii',
  description: 'Termeni și condiții ABT Dental București. Regulamentul serviciilor stomatologice, programări, anulări și obligațiile părților.',
  robots: {
    index: true,
    follow: true,
  },
}

export default function TermsPage() {
  return (
    <main>
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6 text-center">
              Termeni și <span className="text-primary-500">Condiții</span>
            </h1>
            <p className="text-large text-neutral-600 text-center">
              Ultima actualizare: 1 Decembrie 2024
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">1. Informații generale</h2>
                <p className="text-neutral-600 leading-relaxed">
                  Acești Termeni și Condiții reglementează utilizarea site-ului web și serviciile 
                  oferite de ABT Dental, cabinet stomatologic cu sediul în București, România. 
                  Prin accesarea site-ului și utilizarea serviciilor noastre, acceptați în mod 
                  expres și necondiționat acești termeni.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">2. Servicii medicale</h2>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">2.1 Oferirea serviciilor</h3>
                  <p className="text-neutral-600 leading-relaxed">
                    ABT Dental oferă servicii stomatologice complete, incluzând consultații, 
                    tratamente preventive, restaurative, chirurgicale și estetice. Toate serviciile 
                    sunt oferite de personal medical calificat și autorizat conform legislației românești.
                  </p>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">2.2 Calitatea serviciilor</h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Ne angajăm să oferim servicii de calitate superioară, folosind tehnologii moderne 
                    și materiale de calitate. Totuși, rezultatele tratamentelor pot varia în funcție 
                    de cazul individual și de respectarea instrucțiunilor medicale.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">3. Programări și anulări</h2>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">3.1 Programări</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Programările se fac prin telefon, email sau prin formularul de pe site</li>
                    <li>Confirmăm programările prin telefon sau SMS</li>
                    <li>Recomandăm să veniți cu 10 minute înainte de ora programată</li>
                    <li>În cazul întârzierii, vă rugăm să ne anunțați</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">3.2 Anulări</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Anulările trebuie făcute cu cel puțin 24 de ore înainte de programare</li>
                    <li>Anulările de urgență (sub 24 ore) pot fi supuse unei taxe de anulare</li>
                    <li>Neapariția la programare fără anunț poate rezulta în suspendarea serviciilor</li>
                    <li>Pentru anulări, contactați-ne la +40 721 234 567</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">4. Plăți și facturare</h2>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">4.1 Metode de plată</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Numerar (lei românești)</li>
                    <li>Card bancar (Visa, Mastercard)</li>
                    <li>Transfer bancar</li>
                    <li>Plăți în rate (pentru tratamente complexe, în funcție de caz)</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">4.2 Facturare</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Toate serviciile sunt facturate conform tarifelor în vigoare</li>
                    <li>Tarifele pot fi modificate cu notificare prealabilă</li>
                    <li>Facturile se emit la finalizarea serviciilor</li>
                    <li>Pentru servicii complexe, se poate solicita un avans</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">5. Obligații ale pacienților</h2>
                <div className="space-y-4">
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Să furnizeze informații complete și exacte despre starea de sănătate</li>
                    <li>Să respecte instrucțiunile medicale și programul de tratament</li>
                    <li>Să anunțe orice modificări în starea de sănătate sau medicamentele luate</li>
                    <li>Să respecte programările sau să anunțe anulările în timp util</li>
                    <li>Să plătească serviciile conform termenelor convenite</li>
                    <li>Să respecte regulamentul cabinetului și instrucțiunile personalului</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">6. Confidențialitate medicală</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Respectăm confidențialitatea medicală și protejăm informațiile personale ale pacienților 
                    conform legislației românești și a Regulamentului GDPR. Informațiile medicale sunt 
                    partajate doar cu consimțământul explicit al pacientului sau în cazurile prevăzute de lege.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">7. Limitarea răspunderii</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    ABT Dental își asumă responsabilitatea pentru serviciile oferite în limitele legale. 
                    Nu suntem răspunzători pentru:
                  </p>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Rezultatele care depind de respectarea instrucțiunilor medicale</li>
                    <li>Complicațiile cauzate de condiții medicale preexistente</li>
                    <li>Daunele rezultate din necooperarea pacientului</li>
                    <li>Pierderile financiare rezultate din întârzieri sau anulări</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">8. Proprietatea intelectuală</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Toate conținuturile site-ului (texte, imagini, logo-uri, design) sunt proprietatea 
                    ABT Dental și sunt protejate de legile privind drepturile de autor. Utilizarea 
                    neautorizată a acestor conținuturi este interzisă.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">9. Modificări ale termenilor</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Ne rezervăm dreptul de a modifica acești Termeni și Condiții oricând. 
                    Modificările vor fi publicate pe site cu data actualizării. Utilizarea 
                    continuă a serviciilor după modificări constituie acceptarea noilor termeni.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">10. Legea aplicabilă</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Acești Termeni și Condiții sunt guvernați de legea română. Orice dispută 
                    va fi soluționată de instanțele competente din România.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">11. Contact</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Pentru întrebări despre acești Termeni și Condiții, vă rugăm să ne contactați:
                  </p>
                  <div className="bg-neutral-50 p-6 rounded-lg">
                    <p className="text-neutral-700">
                      <strong>ABT Dental</strong><br />
                      Bd. Aviatorilor 10, Sector 1<br />
                      București 011851, România<br />
                      Telefon: +40 721 234 567<br />
                      Email: contact@abt-dental.ro
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
