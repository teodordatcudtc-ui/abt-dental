import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog Stomatologic - ABT Dental București | Sfaturi și Informații Dentare',
  description: 'Blog stomatologic ABT Dental: sfaturi pentru sănătatea dinților, informații despre tratamente, prevenție și îngrijire dentară. Rămâi la curent cu cele mai noi informații!',
  openGraph: {
    title: 'Blog Stomatologic - ABT Dental București',
    description: 'Sfaturi pentru sănătatea dinților, informații despre tratamente și prevenție dentară.',
    images: ['/images/blog-og.jpg'],
  },
}

export default function BlogPage() {
  const blogPosts = [
    {
      title: 'Cum Să Îți Îngrijești Dinții Zilnic: Ghid Complet',
      excerpt: 'Descoperă cele mai importante pași pentru o îngrijire dentară optimă zilnică și cum să previ cariile și bolile parodontale.',
      date: '15 Decembrie 2024',
      readTime: '5 min',
      category: 'Îngrijire Dentară',
      image: '/images/blog/ingrijire-dentara.jpg',
      slug: 'cum-sa-ti-ingrijesti-dintii-zilnic'
    },
    {
      title: 'Implanturile Dentare: Tot Ce Trebuie Să Știi',
      excerpt: 'Află totul despre implanturile dentare: avantaje, procesul de tratament, costuri și cum să alegi cel mai bun specialist.',
      date: '10 Decembrie 2024',
      readTime: '8 min',
      category: 'Implantologie',
      image: '/images/blog/implanturi-dentare.jpg',
      slug: 'implanturile-dentare-tot-ce-trebuie-sa-stii'
    },
    {
      title: 'Aparatele Dentare la Adulți: Opțiuni Moderne',
      excerpt: 'Descoperă opțiunile moderne de tratament ortodontic pentru adulți: Invisalign, aparate linguale și sistemul Damon.',
      date: '5 Decembrie 2024',
      readTime: '6 min',
      category: 'Ortodonție',
      image: '/images/blog/aparate-dentare-adulti.jpg',
      slug: 'aparatele-dentare-la-adulti-optiuni-moderne'
    },
    {
      title: 'Albirea Dentară: Metode și Rezultate',
      excerpt: 'Află despre diferitele metode de albire dentală, de la tratamentele profesionale la produsele de acasă.',
      date: '1 Decembrie 2024',
      readTime: '4 min',
      category: 'Estetică Dentară',
      image: '/images/blog/albire-dentara.jpg',
      slug: 'albirea-dentara-metode-si-rezultate'
    },
    {
      title: 'Gingivita: Simptome, Cauze și Tratament',
      excerpt: 'Înțelege ce este gingivita, cum să o recunoști și ce tratamente sunt disponibile pentru a o combate.',
      date: '25 Noiembrie 2024',
      readTime: '5 min',
      category: 'Parodontologie',
      image: '/images/blog/gingivita.jpg',
      slug: 'gingivita-simptome-cauze-si-tratament'
    },
    {
      title: 'Alimentația și Sănătatea Dentară',
      excerpt: 'Descoperă cum alimentația influențează sănătatea dinților și ce alimente să eviți pentru un zâmbet sănătos.',
      date: '20 Noiembrie 2024',
      readTime: '6 min',
      category: 'Prevenție',
      image: '/images/blog/alimentatie-dentara.jpg',
      slug: 'alimentatia-si-sanatatea-dentara'
    }
  ]

  const categories = [
    'Toate',
    'Îngrijire Dentară',
    'Implantologie',
    'Ortodonție',
    'Estetică Dentară',
    'Parodontologie',
    'Prevenție'
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-1 mb-6">
              Blog <span className="text-primary-500">Stomatologic</span>
            </h1>
            <p className="text-large text-neutral-600 mb-8">
              Rămâi la curent cu cele mai noi informații despre sănătatea dentară, 
              tratamente moderne și sfaturi pentru un zâmbet perfect.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-neutral-200">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  category === 'Toate'
                    ? 'bg-primary-500 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-primary-100 hover:text-primary-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={post.slug} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-16 h-16 text-primary-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center text-sm text-neutral-500 mb-3">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span>{post.readTime} citire</span>
                  </div>

                  <h2 className="text-xl font-semibold text-neutral-900 mb-3 group-hover:text-primary-500 transition-colors duration-200">
                    {post.title}
                  </h2>

                  <p className="text-neutral-600 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-primary-500 font-medium hover:text-primary-600 transition-colors duration-200"
                  >
                    Citește mai mult
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="btn-primary">
              Încarcă Mai Multe Articole
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="heading-2 mb-6">Rămâi la Curent</h2>
            <p className="text-large text-neutral-600 mb-8">
              Abonează-te la newsletter-ul nostru pentru a primi cele mai noi articole 
              despre sănătatea dentară direct în inbox.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                required
              />
              <button
                type="submit"
                className="btn-primary whitespace-nowrap"
              >
                Abonează-te
              </button>
            </form>

            <p className="text-sm text-neutral-500 mt-4">
              Nu vom partaja niciodată adresa ta de email. Te poți dezabona oricând.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-white mb-6">
            Ai Întrebări despre Sănătatea Dentară?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Contactează-ne pentru o consultație gratuită și descoperă cum putem 
            îți îmbunătăți sănătatea dentară cu serviciile noastre profesionale.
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
