import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, type Project } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="py-10 relative">
      {/* Background decorative elements */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-gradient-to-br from-[#7a2cff]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">A showcase of my recent work</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 relative z-10">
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
      className="group"
    >
      <div className="card rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#00f0d6]/30 transition-all duration-300 hover:shadow-neon-glow shine-effect">
        {/* Project number badge */}
        <div className="absolute top-6 left-6 z-20 w-10 h-10 rounded-full bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] flex items-center justify-center font-bold text-black text-sm badge-pulse">
          {(index + 1).toString().padStart(2, '0')}
        </div>

        {shots.length > 0 && (
          <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#0b1a26] to-[#0f1f2e] img-zoom">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImage}
                src={shots[currentImage]}
                alt={project.title}
                className="w-full h-full object-contain"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatePresence>
            {/* Overlay gradient that intensifies on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1929] via-transparent to-transparent opacity-100 group-hover:opacity-80 transition-opacity" />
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

        <div className="p-6 relative">
          <h3 className="font-bold text-xl text-slate-100 group-hover:text-[#00f0d6] transition-colors mb-3">{project.title}</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:border-[#00f0d6]/30 hover:text-slate-300 transition-all cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">{project.desc}</p>
          <div className="flex gap-3">
            <a
              className="flex-1 text-center px-5 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-300 font-medium text-sm hover:border-[#00f0d6]/50 hover:text-[#00f0d6] hover:bg-slate-800/70 transition-all"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source Code
            </a>
            <a
              className="flex-1 text-center px-5 py-3 rounded-xl bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black font-semibold text-sm hover:shadow-neon-glow transition-all shimmer-btn"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
