'use client'

import Link from 'next/link'

interface ServiceCardProps {
  title: string
  description: string
  icon: React.ReactNode
  href: string
  features: string[]
  delay?: number
}

const ServiceCard = ({ title, description, icon, href, features, delay = 0 }: ServiceCardProps) => {
  return (
    <div className="group animate-fade-in-up h-full" style={{ animationDelay: `${delay}s` }}>
      <Link href={href} className="block h-full">
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full min-h-[500px] glass-card group-hover:scale-105 flex flex-col">
          {/* Icon */}
          <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors duration-300">
            <div className="text-primary-500 group-hover:text-white transition-colors duration-300">
              {icon}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col">
            <h3 className="text-xl font-semibold text-neutral-900 mb-4 group-hover:text-primary-500 transition-colors duration-300">
              {title}
            </h3>
            
            <p className="text-neutral-600 mb-6 leading-relaxed">
              {description}
            </p>

            {/* Features */}
            <ul className="space-y-2 flex-1">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center text-sm text-neutral-600">
                  <svg className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="flex items-center text-primary-500 font-medium group-hover:text-primary-600 transition-colors duration-300 mt-6">
            <span>Află mai multe</span>
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ServiceCard
