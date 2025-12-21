import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, type Project } from '../data'

export default function Projects() {
  return (
    <section id="projects">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-2xl font-semibold mb-6">
        Projects
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const [index, setIndex] = useState(0)
  const shots = project.screenshots ?? []
  const hasShots = shots.length > 0

  useEffect(() => {
    if (!hasShots || shots.length <= 1) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % shots.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [hasShots, shots.length])

  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.02 }} 
      transition={{ duration: 0.3 }}
      className="card p-0 rounded-2xl overflow-hidden shadow-neon-md hover:shadow-neon-glow group"
    >
      {hasShots && (
        <div className="relative rounded-t-2xl overflow-hidden border-b border-slate-800 bg-gradient-to-br from-[#0b1a26] to-[#0f1f2e]">
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={shots[index]}
              alt={`${project.title} screenshot ${index + 1}`}
              className="w-full h-56 object-contain"
              loading="lazy"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            />
          </AnimatePresence>
          {shots.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {shots.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-[#00f0d6]' : 'w-1.5 bg-slate-600'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-bold text-xl text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-300">
            {project.title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-[#7a2cff]/20 to-[#00f0d6]/20 text-[#00f0d6] border border-[#00f0d6]/30"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.desc}</p>

        <div className="flex gap-3">
          <a 
            className="flex-1 text-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#7a2cff]/10 to-[#00f0d6]/10 border border-[#00f0d6]/30 text-[#00f0d6] font-medium text-sm hover:from-[#7a2cff]/20 hover:to-[#00f0d6]/20 transition-all hover:scale-105" 
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Code
          </a>
          <a 
            className="flex-1 text-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black font-medium text-sm hover:shadow-neon-glow transition-all hover:scale-105" 
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  )
}
