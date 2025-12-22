import { useState } from 'react'
import { motion } from 'framer-motion'
import { skillCategories } from '../data'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
}

const categoryVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
}

const skillVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3 }
  }
}

// Category gradient colors
const categoryColors: Record<string, { from: string; to: string; border: string }> = {
  'Programming': { from: '#7a2cff', to: '#a855f7', border: '#a855f7' },
  'Frontend': { from: '#00f0d6', to: '#22d3ee', border: '#00f0d6' },
  'Backend': { from: '#f97316', to: '#fb923c', border: '#f97316' },
  'Database': { from: '#10b981', to: '#34d399', border: '#10b981' },
  'UI/UX Design': { from: '#ec4899', to: '#f472b6', border: '#ec4899' },
  'Tools': { from: '#6366f1', to: '#818cf8', border: '#6366f1' }
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filteredCategories = activeCategory
    ? skillCategories.filter(cat => cat.name === activeCategory)
    : skillCategories

  return (
    <section id="skills" className="relative">
      {/* Background decorative elements */}
      <div className="absolute top-1/3 -right-32 w-72 h-72 bg-gradient-to-br from-[#7a2cff]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-32 w-64 h-64 bg-gradient-to-br from-[#00f0d6]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 relative z-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Skills & <span className="gradient-text">Technologies</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          A collection of technologies and tools I use to bring ideas to life
        </p>
      </motion.div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === null
            ? 'bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black'
            : 'bg-slate-800/50 text-slate-400 hover:text-white border border-slate-700/50 hover:border-slate-600'
            }`}
        >
          All Skills
        </button>
        {skillCategories.map((category) => {
          const colors = categoryColors[category.name] || categoryColors['Programming']
          const isActive = activeCategory === category.name
          return (
            <button
              key={category.name}
              onClick={() => setActiveCategory(isActive ? null : category.name)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${isActive
                ? 'text-black'
                : 'bg-slate-800/50 text-slate-400 hover:text-white border border-slate-700/50 hover:border-slate-600'
                }`}
              style={isActive ? { background: `linear-gradient(to right, ${colors.from}, ${colors.to})` } : {}}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          )
        })}
      </div>

      {/* Skills Grid */}
      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={activeCategory || 'all'}
      >
        {filteredCategories.map((category) => {
          const colors = categoryColors[category.name] || categoryColors['Programming']
          return (
            <motion.div
              key={category.name}
              variants={categoryVariants}
              className="group relative"
            >
              {/* Card */}
              <div
                className="card p-6 rounded-2xl relative overflow-hidden h-full transition-all duration-300 hover:translate-y-[-4px] shine-effect"
                style={{
                  borderColor: `${colors.border}20`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${colors.border}50`
                  e.currentTarget.style.boxShadow = `0 0 30px ${colors.from}25`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = `${colors.border}20`
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* Gradient accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 opacity-80"
                  style={{ background: `linear-gradient(to right, ${colors.from}, ${colors.to})` }}
                />

                {/* Category header */}
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 animate-float icon-hover"
                    style={{
                      background: `linear-gradient(135deg, ${colors.from}20, ${colors.to}20)`,
                      border: `1px solid ${colors.border}40`,
                      animationDelay: `${Math.random() * 2}s`
                    }}
                  >
                    {category.icon}
                  </div>
                  <div>
                    <h3
                      className="font-bold text-xl transition-colors duration-300"
                      style={{ color: colors.border }}
                    >
                      {category.name}
                    </h3>
                    <p className="text-sm text-slate-500">{category.skills.length} technologies</p>
                  </div>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={skillVariants}
                      whileHover={{
                        scale: 1.08,
                        y: -3,
                        boxShadow: `0 0 15px ${colors.from}40`
                      }}
                      className="px-3 py-1.5 text-sm rounded-lg cursor-default transition-all duration-200 text-slate-200 hover:text-white"
                      style={{
                        background: `linear-gradient(135deg, ${colors.from}15, ${colors.to}15)`,
                        border: `1px solid ${colors.border}30`,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Decorative blur */}
                <div
                  className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ background: colors.from }}
                />
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
