import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politica de Confidențialitate - ABT Dental București | GDPR',
  description: 'Politica de confidențialitate ABT Dental București. Informații despre prelucrarea datelor personale, conform GDPR și legislației românești.',
  robots: {
    index: true,
    follow: true,
  },
}

export default function PoliticaPrivacyPage() {
  return (
    <main>
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6 text-center">
              Politica de <span className="text-primary-500">Confidențialitate</span>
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
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">1. Introducere</h2>
                <p className="text-neutral-600 leading-relaxed">
                  ABT Dental („noi", „cabinetul nostru", „compania noastră") respectă confidențialitatea 
                  și protecția datelor personale ale pacienților și vizitatorilor site-ului nostru. 
                  Această Politică de Confidențialitate explică cum colectăm, folosim, stocăm și 
                  protejăm informațiile dumneavoastră personale în conformitate cu Regulamentul 
                  General privind Protecția Datelor (GDPR) și legislația română aplicabilă.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">2. Datele pe care le colectăm</h2>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">2.1 Date de identificare</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Numele complet</li>
                    <li>Data nașterii</li>
                    <li>Numărul de telefon</li>
                    <li>Adresa de email</li>
                    <li>Adresa de domiciliu</li>
                    <li>Numărul de identificare personală (CNP)</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">2.2 Date medicale</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Istoricul medical dentar</li>
                    <li>Rezultatele consultațiilor și tratamentelor</li>
                    <li>Radiografii și imagini dentare</li>
                    <li>Informații despre alergii și contraindicații</li>
                    <li>Medicamentele în curs de administrare</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">2.3 Date tehnice</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Adresa IP</li>
                    <li>Tipul de browser și versiunea</li>
                    <li>Pagina de referință</li>
                    <li>Data și ora vizitei</li>
                    <li>Cookie-uri și tehnologii similare</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">3. Scopurile prelucrării</h2>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">3.1 Servicii medicale</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Oferirea serviciilor stomatologice</li>
                    <li>Diagnosticul și tratamentul problemelor dentare</li>
                    <li>Urmărirea evoluției tratamentelor</li>
                    <li>Comunicarea cu pacienții despre programări și tratamente</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">3.2 Obligații legale</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Îndeplinirea obligațiilor de raportare către autorități</li>
                    <li>Arhivarea documentelor medicale conform legislației</li>
                    <li>Asigurarea securității și siguranței pacienților</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">3.3 Marketing și comunicare</h3>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Trimiterea de informații despre servicii (cu consimțământul dumneavoastră)</li>
                    <li>Îmbunătățirea experienței utilizatorilor pe site</li>
                    <li>Analiza utilizării site-ului pentru îmbunătățirea serviciilor</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">4. Bazele legale ale prelucrării</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Prelucrăm datele dumneavoastră personale pe baza următoarelor baze legale:
                  </p>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li><strong>Execuția unui contract:</strong> pentru oferirea serviciilor stomatologice</li>
                    <li><strong>Obligații legale:</strong> pentru arhivarea documentelor medicale și raportarea către autorități</li>
                    <li><strong>Interesele legitime:</strong> pentru îmbunătățirea serviciilor și securitatea pacienților</li>
                    <li><strong>Consimțământul:</strong> pentru activitățile de marketing și comunicare</li>
                    <li><strong>Interesele vitale:</strong> pentru protecția sănătății pacienților</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">5. Durata stocării</h2>
                <div className="space-y-4">
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li><strong>Documente medicale:</strong> 30 de ani de la ultima consultație</li>
                    <li><strong>Date de contact:</strong> până la retragerea consimțământului</li>
                    <li><strong>Date tehnice:</strong> maximum 2 ani</li>
                    <li><strong>Date de marketing:</strong> până la retragerea consimțământului</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">6. Drepturile dumneavoastră</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Conform GDPR, aveți următoarele drepturi:
                  </p>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li><strong>Dreptul la informare:</strong> să știți cum sunt prelucrate datele dumneavoastră</li>
                    <li><strong>Dreptul de acces:</strong> să obțineți o copie a datelor personale</li>
                    <li><strong>Dreptul la rectificare:</strong> să corectați datele inexacte</li>
                    <li><strong>Dreptul la ștergere:</strong> să solicitați ștergerea datelor în anumite condiții</li>
                    <li><strong>Dreptul la restricționare:</strong> să limitați prelucrarea datelor</li>
                    <li><strong>Dreptul la portabilitate:</strong> să obțineți datele într-un format structurat</li>
                    <li><strong>Dreptul la opoziție:</strong> să vă opuneți prelucrării pentru marketing</li>
                    <li><strong>Dreptul la retragerea consimțământului:</strong> oricând, fără a afecta legalitatea prelucrării anterioare</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">7. Securitatea datelor</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Implementăm măsuri tehnice și organizatorice adecvate pentru a proteja datele dumneavoastră personale:
                  </p>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Criptarea datelor sensibile</li>
                    <li>Accesul restricționat la datele personale</li>
                    <li>Formarea personalului privind protecția datelor</li>
                    <li>Audituri regulate de securitate</li>
                    <li>Backup-uri sigure ale datelor</li>
                    <li>Proceduri de răspuns la incidente de securitate</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">8. Partajarea datelor</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Nu vindem, nu închiriem și nu partajăm datele dumneavoastră personale cu terțe părți, 
                    cu excepția următoarelor situații:
                  </p>
                  <ul className="list-disc list-inside text-neutral-600 space-y-2">
                    <li>Cu consimțământul dumneavoastră explicit</li>
                    <li>Pentru îndeplinirea obligațiilor legale</li>
                    <li>Cu furnizorii de servicii care ne ajută să oferim serviciile (sub contracte stricte de confidențialitate)</li>
                    <li>În cazul unei ordonanțe judecătorești</li>
                    <li>Pentru protecția drepturilor și siguranței noastre sau ale pacienților</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">9. Cookie-uri</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Site-ul nostru folosește cookie-uri pentru a îmbunătăți experiența dumneavoastră. 
                    Cookie-urile sunt fișiere mici stocate pe dispozitivul dumneavoastră. Puteți controla 
                    utilizarea cookie-urilor prin setările browser-ului dumneavoastră.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">10. Contact</h2>
                <div className="space-y-4">
                  <p className="text-neutral-600 leading-relaxed">
                    Pentru întrebări despre această Politică de Confidențialitate sau pentru a vă exercita 
                    drepturile, vă rugăm să ne contactați:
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

              <div>
                <h2 className="text-2xl font-semibold text-neutral-900 mb-4">11. Modificări</h2>
                <p className="text-neutral-600 leading-relaxed">
                  Ne rezervăm dreptul de a modifica această Politică de Confidențialitate oricând. 
                  Modificările vor fi publicate pe această pagină cu data actualizării. Vă rugăm să 
                  verificați periodic această pagină pentru a fi la curent cu orice modificări.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
