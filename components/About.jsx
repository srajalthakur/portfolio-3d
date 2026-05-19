'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative w-full min-h-screen py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gradient">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6"
            >
              <p className="text-xl text-gray-300 leading-relaxed">
                Computer Science undergraduate with hands-on experience in building scalable full-stack applications, RESTful APIs. Proficient in java, React, HTML, CSS, JavaScript. Completed 5+ academic and personal projects
with real-world application and impact. Skilled in delivering clean, efficient code and collaborating in agile development
environments.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                With a strong foundation in both frontend and backend technologies, 
                I create seamless digital experiences that users love.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="glass rounded-3xl p-8 space-y-6"
            >
              <h3 className="text-2xl font-semibold">Quick Facts</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>Fast learner & tech enthusiast</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>Problem solver with creative mindset</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>Clean code enthusiast</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>Open source contributor</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
