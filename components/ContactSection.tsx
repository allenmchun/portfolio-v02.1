'use client'

import { motion } from 'framer-motion'
import ContactDock from './ContactDock'
import { HoverTextScramble } from './HoverTextScramble'

export default function ContactSection() {
  return (
    <section id="contact" className="theme-surface min-h-screen flex flex-col justify-center items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-[1.6875rem] lg:text-[2.025rem] font-normal leading-tight">
          <HoverTextScramble text="Let's Talk" />
        </h2>
        <div className="mt-[4.625rem] md:mt-[6.125rem] lg:mt-[7.125rem]">
          <ContactDock />
        </div>
      </motion.div>
    </section>
  )
}
