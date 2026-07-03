'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { HoverTextScramble } from './HoverTextScramble'

export default function AboutSection() {
  const education = [
    { 
      institution: 'UCLA', 
      degree: 'MS in Data Science', 
      logo: '/images/logo-ucla.jpeg',
      logoBg: 'bg-blue-600',
      url: 'https://www.ucla.edu/'
    },
    { 
      institution: 'UCLA', 
      degree: 'BS in Statistics', 
      logo: '/images/logo-ucla.jpeg',
      logoBg: 'bg-blue-600',
      url: 'https://www.ucla.edu/'
    }
  ]

  const experience = [
    { 
      company: 'Latham & Watkins LLP', 
      position: 'Data Engineer', 
      logo: '/images/logo-lw.jpg',
      logoBg: 'bg-red-600',
      url: 'https://www.lw.com/'
    },
    { 
      company: 'UCLA Women\'s Basketball', 
      position: 'Data Science Intern', 
      logo: '/images/logo-uclawbb.jpeg',
      logoBg: 'bg-blue-600',
      url: 'https://uclabruins.com/sports/womens-basketball'
    },
    { 
      company: 'UCLA Football', 
      position: 'Recruiting Analyst Intern', 
      logo: '/images/logo-uclafb.png',
      logoBg: 'bg-blue-600',
      url: 'https://uclabruins.com/sports/football'
    }
  ]

  return (
    <section id="about" className="theme-surface min-h-screen py-20">
      <div className="container-max px-8 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - About Me Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-32"
          >
            <h2 className="text-[1.6875rem] lg:text-[2.025rem] font-normal leading-tight">
              <HoverTextScramble text="About Me" />
            </h2>
          </motion.div>

          {/* Right Column - Education & Experience */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-16"
          >
            {/* Education Section */}
            <div>
              <h3 className="text-[1.6875rem] font-normal leading-[2.025rem] mb-8">
                <HoverTextScramble text="Education" />
              </h3>
              <div className="space-y-6">
                {education.map((item, index) => (
                  <motion.div
                    key={`${item.institution}-${item.degree}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4"
                  >
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.institution} website`}
                      className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 relative transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                      style={{ backgroundColor: item.logoBg.includes('blue') ? '#2563eb' : '#dc2626' }}
                    >
                      <Image
                        src={item.logo}
                        alt={item.institution}
                        fill
                        className="object-contain"
                      />
                    </a>
                    <div>
                      <div className="text-xl font-normal">{item.institution}</div>
                      <div className="theme-muted-text text-lg">{item.degree}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Experience Section */}
            <div>
              <h3 className="text-[1.6875rem] font-normal leading-[2.025rem] mb-8">
                <HoverTextScramble text="Experience" />
              </h3>
              <div className="space-y-6">
                {experience.map((item, index) => (
                  <motion.div
                    key={`${item.company}-${item.position}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + (index * 0.1) }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4"
                  >
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.company} website`}
                      className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 relative transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                      style={{ backgroundColor: item.logoBg.includes('blue') ? '#2563eb' : '#dc2626' }}
                    >
                      <Image
                        src={item.logo}
                        alt={item.company}
                        fill
                        className="object-contain"
                      />
                    </a>
                    <div>
                      <div className="text-xl font-normal">{item.company}</div>
                      <div className="theme-muted-text text-lg">{item.position}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
