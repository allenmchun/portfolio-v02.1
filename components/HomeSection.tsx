'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { type CSSProperties, useEffect, useState } from 'react'
import { GooeyText } from './GooeyText'

const heroPhrases = [
  'Solving Problems',
  'Driving Business Growth',
  'Translating Complexity',
  'Uncovering Hidden Value',
  'Powering Strategy',
]

export default function HomeSection() {
  const [isChrome, setIsChrome] = useState(false)
  const heroOffset = {
    '--hero-offset': isChrome ? '78px' : '16px',
  } as CSSProperties

  useEffect(() => {
    // Check if browser is Chrome
    const isChromeBrowser = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor)
    setIsChrome(isChromeBrowser)
  }, [])

  const portfolioImages = [
    { src: '/images/portfolio-airlines.jpg', alt: 'Airplane in blue sky', link: 'https://ucladatares.medium.com/analyzing-domestic-airlines-and-flights-4ea21f31d932' },
    { src: '/images/portfolio-rockets.jpg', alt: 'Rockets basketball players', link: 'https://www.bruinsportsanalytics.com/post/why-the-houston-rockets-small-ball-experiment-failed' },
    { src: '/images/portfolio-knicks.jpeg', alt: 'Julius Randle basketball', link: 'https://www.bruinsportsanalytics.com/post/knicks_success' },
    { src: '/images/portfolio-nba.jpg', alt: 'Michael Jordan NBA', link: 'https://fcpanalytics.wordpress.com/wp-content/uploads/2022/04/predicting_nba_salaries-1.pdf' },
    { src: '/images/portfolio-indeed.jpg', alt: 'Modern interior space', link: 'https://fcpanalytics.wordpress.com/wp-content/uploads/2022/03/140xp_final_report.pdf' },
    { src: '/images/portfolio-mufc.jpg', alt: 'Soccer player celebration', link: 'https://public.tableau.com/app/profile/allen8597/viz/ManchesterUnited2022-2023/ManchesterUnited' },
    { src: '/images/portfolio-nba-k.jpg', alt: 'International basketball players', link: 'https://medium.com/@allenmchun/using-k-means-clustering-to-identify-nba-player-similarity-2b33f11e3aa7' },
    { src: '/images/portfolio-thesis.jpg', alt: 'Thesis project cover', link: 'https://escholarship.org/uc/item/3xr99615#main' }
  ]

  return (
    <section id="home" className="theme-surface min-h-screen min-h-[100svh] flex flex-col">
            {/* Main Content */}
      <div className="flex-1 flex flex-col justify-start pt-28 pb-10 md:justify-end md:pt-0 md:pb-16">
        <div className="max-w-7xl px-6 sm:px-8 lg:px-16">
          {/* 
            Keep the original desktop alignment offset, but avoid applying it on
            mobile where it can squeeze or clip the hero text.
          */}
          <div
            className="max-w-6xl md:[margin-left:var(--hero-offset)]"
            style={heroOffset}
          >
            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-10 sm:mb-16"
            >
              <h1 className="text-[30px] sm:text-[40px] lg:text-[50px] font-normal leading-tight">
                <GooeyText
                  texts={heroPhrases}
                  morphTime={1}
                  cooldownTime={4}
                  textClassName="text-[30px] sm:text-[40px] lg:text-[50px] font-normal leading-tight"
                />
                <div>with Data-Driven Insights</div>
              </h1>
            </motion.div>

            {/* Portfolio Preview Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-4 gap-2 sm:grid-cols-4 sm:gap-4 md:grid-cols-4 lg:grid-cols-8 max-w-6xl"
            >
              {portfolioImages.slice().reverse().map((image, index) => (
                <motion.a
                  key={image.alt}
                  href={image.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 + (index * 0.1) }}
                  className="theme-project-border relative aspect-[3/4] rounded-lg overflow-hidden bg-gray-800 border cursor-pointer"
                >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 25vw, (max-width: 1024px) 25vw, 14vw"
                  className="object-cover hover:scale-105 transition-transform duration-300"
                  priority={index < 3} // Prioritize first 3 images
                />
              </motion.a>
            ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
