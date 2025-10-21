'use client'

import Link from 'next/link'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-primary-50 to-secondary-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-transparent" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-100 rounded-full opacity-60 animate-float" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-secondary-100 rounded-full opacity-60 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-accent-100 rounded-full opacity-60 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in-up">
            <h1 className="heading-1 mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Cabinet Stomatologic{' '}
              <span className="text-primary-500">ABT Dental</span>
            </h1>
            
            <p className="text-large mb-8 text-neutral-600 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              Implantologie, Ortodonție, Estetică Dentară și Tratamente Complete în București. 
              Experiență de peste 15 ani în stomatologie modernă cu tehnologie de ultimă generație.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <Link href="/contact#programare" className="btn-primary text-lg px-8 py-4">
                Programează Consultația
              </Link>
              <Link href="/servicii" className="btn-secondary text-lg px-8 py-4">
                Vezi Serviciile
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-3 gap-8 text-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <div>
                <div className="text-3xl font-bold text-primary-500 mb-2">15+</div>
                <div className="text-sm text-neutral-600">Ani Experiență</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-500 mb-2">5000+</div>
                <div className="text-sm text-neutral-600">Pacienți Mulțumiți</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-500 mb-2">100%</div>
                <div className="text-sm text-neutral-600">Satisfacție</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Main Image Placeholder */}
              <div className="w-full h-96 lg:h-[500px] bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-32 h-32 text-primary-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <p className="text-primary-400 font-medium">Imagine Clinică Modernă</p>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 glass-card animate-float" style={{ animationDuration: '3s' }}>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">Tratament Complet</div>
                    <div className="text-sm text-neutral-600">Tehnologie Modernă</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 glass-card animate-float" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">Echipa Expertă</div>
                    <div className="text-sm text-neutral-600">Doctori Specializați</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-primary-500 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-500 rounded-full mt-2 animate-float" style={{ animationDuration: '2s' }} />
        </div>
      </div>
    </section>
  )
}

export default Hero
