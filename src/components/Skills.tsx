import { motion } from 'framer-motion'

type SkillCategory = {
  name: string
  icon: string
  color: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    icon: '💻',
    color: '#00f0d6',
    skills: ['Java', 'C', 'Python', 'JavaScript', 'TypeScript']
  },
  {
    name: 'Frontend',
    icon: '🎨',
    color: '#7a2cff',
    skills: ['React', 'HTML', 'CSS', 'Tailwind', 'Framer Motion']
  },
  {
    name: 'Backend & Database',
    icon: '⚙️',
    color: '#00f0d6',
    skills: ['Node.js', 'Express', 'MySQL', 'MongoDB', 'PostgreSQL']
  },
  {
    name: 'Tools & Design',
    icon: '🛠️',
    color: '#7a2cff',
    skills: ['Git', 'VS Code', 'Figma', '3D Designing', 'Logo Design']
  }
]

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const categoryVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="skills" className="relative">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="flex items-center gap-4 mb-10"
      >
        <motion.div
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 border border-[#00f0d6]/30 flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <span className="text-2xl">⚡</span>
        </motion.div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white">Skills & Technologies</h2>
          <p className="text-slate-500 text-sm">Technologies I work with</p>
        </div>
        <motion.div
          className="flex-1 h-px bg-gradient-to-r from-[#7a2cff]/50 via-[#00f0d6]/50 to-transparent ml-4"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid md:grid-cols-2 gap-6"
      >
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={category.name}
            variants={categoryVariants}
            className="group relative"
          >
            {/* Glow effect on hover */}
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
              style={{ background: `linear-gradient(135deg, ${category.color}20, transparent)` }}
            />

            <div className="relative card p-6 rounded-2xl border border-white/10 backdrop-blur-sm overflow-hidden h-full">
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <motion.div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `linear-gradient(135deg, ${category.color}30, ${category.color}10)` }}
                  whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                >
                  {category.icon}
                </motion.div>
                <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                <motion.div
                  className="ml-auto px-2 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: `${category.color}15`,
                    color: category.color,
                    border: `1px solid ${category.color}30`
                  }}
                >
                  {category.skills.length} skills
                </motion.div>
              </div>

              {/* Skills grid */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <motion.div
                    key={skill}
                    className="relative px-4 py-2 rounded-xl border border-white/10 text-sm font-medium overflow-hidden group/skill"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + catIdx * 0.1 + idx * 0.05 }}
                    whileHover={{
                      scale: 1.05,
                      borderColor: `${category.color}50`,
                      y: -2
                    }}
                  >
                    {/* Hover gradient */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover/skill:opacity-100 transition-opacity"
                      style={{ background: `linear-gradient(135deg, ${category.color}15, transparent)` }}
                    />
                    <span className="relative text-slate-300 group-hover/skill:text-white transition-colors">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Additional Skills Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-8 relative overflow-hidden"
      >
        <div className="card p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <span className="text-lg">🎯</span>
              </motion.div>
              <div>
                <div className="text-white font-semibold">Currently Learning</div>
                <div className="text-slate-400 text-sm">Always expanding my skillset</div>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {['Next.js', 'AWS', 'Docker', 'GraphQL'].map((tech, idx) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#7a2cff]/10 to-[#00f0d6]/10 border border-[#00f0d6]/20 text-[#00f0d6] text-sm font-medium"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
