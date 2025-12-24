import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, type Project } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="py-10 relative overflow-hidden px-0">
      {/* Background decorative elements - hidden on mobile to prevent overflow */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-gradient-to-br from-[#7a2cff]/10 to-transparent rounded-full blur-3xl pointer-events-none hidden md:block" />
      <div className="absolute bottom-1/4 -right-32 w-48 h-48 bg-gradient-to-br from-[#00f0d6]/10 to-transparent rounded-full blur-3xl pointer-events-none hidden md:block" />

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16 relative z-10 px-2">
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-[#7a2cff]/20 to-[#00f0d6]/20 border border-[#00f0d6]/30 text-[#00f0d6] mb-4">
          💼 My Work
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto px-4">A showcase of my recent work and passion projects</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 relative z-10 items-stretch w-full max-w-full">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [currentImage, setCurrentImage] = useState(0)
  const shots = project.screenshots ?? []

  useEffect(() => {
    if (shots.length <= 1) return
    const timer = setInterval(() => setCurrentImage((prev) => (prev + 1) % shots.length), 3000)
    return () => clearInterval(timer)
  }, [shots.length])

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="group h-full w-full max-w-full"
    >
      <div className="card relative rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#00f0d6]/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,240,214,0.15)] h-full flex flex-col">
        {/* Project number badge */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20 w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] flex items-center justify-center font-bold text-black text-xs md:text-sm shadow-lg">
          {(index + 1).toString().padStart(2, '0')}
        </div>

        {/* Status badge */}
        <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20 px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-[10px] md:text-xs font-medium flex items-center gap-1 md:gap-1.5">
          <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-green-400 animate-pulse" />
          Live
        </div>

        {shots.length > 0 && (
          <div className="relative min-h-56 overflow-hidden bg-gradient-to-br from-[#0b1a26] to-[#0f1f2e]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImage}
                src={shots[currentImage]}
                alt={project.title}
                className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatePresence>
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1929] via-[#0a1929]/20 to-transparent" />
            {shots.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {shots.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === currentImage
                      ? 'w-8 bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] shadow-neon-md'
                      : 'w-2 bg-slate-600 hover:bg-slate-500'
                      }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        <div className="p-6 relative flex-1 flex flex-col">
          {/* Title with icon */}
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-5 h-5 text-[#00f0d6] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            <h3 className="font-bold text-xl text-slate-100 group-hover:text-[#00f0d6] transition-colors truncate">{project.title}</h3>
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-[#7a2cff]/10 to-[#00f0d6]/10 border border-slate-700/50 text-slate-300 hover:border-[#00f0d6]/40 transition-all cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">{project.desc}</p>

          {/* Action buttons */}
          <div className="flex gap-3 mt-auto">
            <a
              className="flex-1 text-center px-5 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-300 font-medium text-sm hover:border-[#00f0d6]/50 hover:text-[#00f0d6] hover:bg-slate-800/70 transition-all flex items-center justify-center gap-2"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
              Code
            </a>
            <a
              className="flex-1 text-center px-5 py-3 rounded-xl bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black font-semibold text-sm hover:shadow-neon-glow transition-all flex items-center justify-center gap-2"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
