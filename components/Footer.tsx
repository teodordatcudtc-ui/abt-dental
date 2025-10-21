import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    servicii: [
      { name: 'Implantologie', href: '/tratamente/implantologie' },
      { name: 'Ortodonție', href: '/tratamente/ortodontie' },
      { name: 'Estetică Dentară', href: '/tratamente/estetica-dentara' },
      { name: 'Endodonție', href: '/tratamente/endodontie' },
      { name: 'Parodontologie', href: '/tratamente/parodontologie' },
    ],
    cabinet: [
      { name: 'Despre Noi', href: '/despre' },
      { name: 'Galerie', href: '/galerie' },
      { name: 'Recenzii', href: '/recenzii' },
      { name: 'Blog', href: '/blog' },
    ],
    legal: [
      { name: 'Politica de Confidențialitate', href: '/politica-privacy' },
      { name: 'Termeni și Condiții', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookie-policy' },
    ],
  }

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <span className="text-xl font-serif font-bold">ABT Dental</span>
            </Link>
            <p className="text-neutral-300 mb-6 leading-relaxed">
              Cabinet stomatologic modern din București, oferind servicii complete de implantologie, 
              ortodonție și estetică dentală cu tehnologie de ultimă generație.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span className="text-neutral-300">Str. Matei Voievod 60, București</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <a href="tel:+40733525544" className="text-neutral-300 hover:text-primary-400 transition-colors">
                  +40 733 525 544
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <a href="mailto:contact@abt-dental.ro" className="text-neutral-300 hover:text-primary-400 transition-colors">
                  contact@abt-dental.ro
                </a>
              </div>
            </div>
          </div>

          {/* Servicii */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Servicii</h3>
            <ul className="space-y-3">
              {footerLinks.servicii.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-neutral-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cabinet */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Cabinet</h3>
            <ul className="space-y-3">
              {footerLinks.cabinet.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-neutral-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Program și Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Program</h3>
            <div className="space-y-3 text-neutral-300">
              <div className="flex justify-between">
                <span>Luni - Vineri:</span>
                <span>08:00 - 20:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sâmbătă:</span>
                <span>09:00 - 15:00</span>
              </div>
              <div className="flex justify-between">
                <span>Duminică:</span>
                <span>Închis</span>
              </div>
            </div>
            <div className="mt-8">
              <Link 
                href="/contact#programare"
                className="btn-primary w-full text-center block"
              >
                Programează-te Online
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-neutral-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-neutral-400 text-sm">
              © {currentYear} ABT Dental. Toate drepturile rezervate.
            </div>
            <div className="flex space-x-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-neutral-400 hover:text-primary-400 text-sm transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
