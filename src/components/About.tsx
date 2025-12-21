import { motion } from 'framer-motion'

const highlights = [
  { icon: '🎯', label: 'Focus Area', value: 'Full Stack Development' },
  { icon: '💡', label: 'Passion', value: 'Building User-Centric Solutions' },
  { icon: '🚀', label: 'Goal', value: 'Creating Impactful Products' }
]

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="about" className="relative pt-6">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="flex items-center gap-4 mb-8"
      >
        <motion.div
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 border border-[#00f0d6]/30 flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <span className="text-2xl">👤</span>
        </motion.div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white">About Me</h2>
          <p className="text-slate-500 text-sm">Get to know me better</p>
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
        className="grid lg:grid-cols-5 gap-6"
      >
        {/* Main About Card */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-3 relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#7a2cff]/10 to-[#00f0d6]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative card p-8 rounded-2xl border border-white/10 backdrop-blur-sm overflow-hidden">
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#7a2cff]/10 to-transparent rounded-bl-full" />

            <div className="relative space-y-4">
              <motion.p
                className="text-slate-300 text-lg leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                I'm a <span className="text-[#00f0d6] font-medium">Computer Science Engineering</span> student
                with a strong interest in web development, UI design, and problem-solving. I enjoy building
                clean, responsive, and user-friendly applications.
              </motion.p>

              <motion.p
                className="text-slate-400 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                I'm constantly learning new technologies and working on projects that help me grow as a developer.
                Currently exploring <span className="text-white/80">full-stack development</span> and open to
                internships, collaborations, and real-world project opportunities.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-3 pt-4"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {['Problem Solving', 'Clean Code', 'Team Player', 'Fast Learner'].map((trait, idx) => (
                  <motion.span
                    key={trait}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300"
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: 'rgba(0,240,214,0.1)',
                      borderColor: 'rgba(0,240,214,0.3)'
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                  >
                    {trait}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Highlights Cards */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 flex flex-col gap-4"
        >
          {highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              className="group relative card p-5 rounded-xl border border-white/10 backdrop-blur-sm overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              whileHover={{ scale: 1.02, borderColor: 'rgba(0,240,214,0.3)' }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#7a2cff]/5 to-[#00f0d6]/5"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative flex items-center gap-4">
                <motion.div
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 flex items-center justify-center text-2xl"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {item.icon}
                </motion.div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">{item.label}</div>
                  <div className="text-white font-medium">{item.value}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
