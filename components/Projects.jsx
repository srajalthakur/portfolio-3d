'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Code } from 'lucide-react'

const projects = [
  {
    title: 'Shakti Shield',
    description: 'Your personal safety companion',
    tech: ['Next.js', 'React 18', 'MongoDB Atlas', 'Google OAuth', 'Leaflet.js', 'Twilio API'],
    demoLink: 'https://shakti-shield-sand.vercel.app/',
    codeLink: 'https://github.com/srajalthakur/Shakti-Shield',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'ATM Simulator System',
    description: 'Java ATM Banking System with GUI',
    tech: ['Java Core', 'JDBC', 'MySQl', 'Swing', 'JCalendar Integration'],
    demoLink: '#',
    codeLink: 'https://github.com/srajalthakur/ATM-SIMULATOR-SYSTEM-MASTER',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Secure Share',
    description: 'Secure File Sharing System',
    tech: ['Python', 'JWT Authentication', 'PostgreSQL', 'JavaScript', 'HTML/CSS'],
    demoLink: '#',
    codeLink: 'https://github.com/srajalthakur/secure_share',
    gradient: 'from-orange-500 to-red-500',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" ref={ref} className="relative w-full min-h-screen py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gradient">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
              >
                <div className={`w-full h-48 bg-gradient-to-br ${project.gradient} rounded-xl mb-6 opacity-80 group-hover:opacity-100 transition-opacity`} />
                
                <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-[#2a2a2a] rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  {project.demoLink && project.demoLink !== '#' && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm hover:text-blue-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                  {project.codeLink && project.codeLink !== '#' && (
                    <a
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm hover:text-blue-400 transition-colors"
                    >
                      <Code size={16} />
                      Code
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
