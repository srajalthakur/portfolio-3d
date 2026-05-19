'use client'

import { motion } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl w-full text-center"
      >
        <h2 className="text-5xl font-bold mb-6 gradient-text">Let's Connect</h2>
        <p className="text-gray-400 text-lg mb-12">
          I'm always open to discussing new projects, creative ideas, or opportunities.
        </p>

        <div className="flex justify-center gap-8 mb-12">
          {/* Email */}
          <a 
            href="mailto:srajal@example.com" 
            className="p-4 glass rounded-full hover:scale-110 transition-transform"
          >
            <FaEnvelope size={24} />
          </a>

          {/* GitHub */}
          <a 
            href="https://github.com/srajalthakur" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-4 glass rounded-full hover:scale-110 transition-transform"
          >
            <FaGithub size={24} />
          </a>

          {/* LinkedIn */}
          <a 
            href="https://www.linkedin.com/in/srajal-singh-bb5920238/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-4 glass rounded-full hover:scale-110 transition-transform"
          >
            <FaLinkedin size={24} />
          </a>
        </div>

        <motion.a
          href="mailto:srajal@example.com"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
        >
          Get In Touch
        </motion.a>
      </motion.div>
    </section>
  )
}
