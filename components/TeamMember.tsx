'use client'

import Image from 'next/image'

interface TeamMemberProps {
  name: string
  position: string
  specialization: string
  experience: string
  education: string[]
  image: string
  delay?: number
}

const TeamMember = ({ 
  name, 
  position, 
  specialization, 
  experience, 
  education, 
  image, 
  delay = 0 
}: TeamMemberProps) => {
  return (
    <div className="group animate-fade-in-up" style={{ animationDelay: `${delay}s` }}>
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden glass-card group-hover:scale-105">
        {/* Image */}
        <div className="relative h-80 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
            <div className="text-center">
              <svg className="w-24 h-24 text-primary-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
              <p className="text-primary-400 font-medium">Foto Profesională</p>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-neutral-900 mb-2 group-hover:text-primary-500 transition-colors duration-300">
            {name}
          </h3>
          
          <p className="text-primary-500 font-medium mb-2">
            {position}
          </p>
          
          <p className="text-neutral-600 text-sm mb-4">
            {specialization}
          </p>

          <div className="space-y-3">
            <div className="flex items-center text-sm text-neutral-600">
              <svg className="w-4 h-4 text-primary-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span>{experience}</span>
            </div>

            <div className="space-y-1">
              {education.map((edu, index) => (
                <div key={index} className="flex items-start text-sm text-neutral-600">
                  <svg className="w-4 h-4 text-primary-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM6.18 17.901a1 1 0 001.783.96l3.525-6.525a1 1 0 00-.718-1.536L6.18 17.901z" />
                  </svg>
                  <span>{edu}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamMember
