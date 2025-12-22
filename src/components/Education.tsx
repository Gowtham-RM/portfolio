import { motion } from 'framer-motion'

export default function Education() {
  return (
    <section id="education" className="py-10 relative">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#7a2cff]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">My <span className="gradient-text">Education</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Academic background and qualifications</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto relative z-10">
        <div className="card p-8 rounded-2xl relative border border-slate-700/50 hover:shadow-neon-glow transition-all group shine-effect">
          {/* Animated gradient top line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] rounded-t-2xl" />

          {/* Animated corner accents */}
          <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-gradient-to-br from-[#7a2cff] to-[#00f0d6] badge-pulse" />
          <div className="absolute -top-2 -right-2 w-3 h-3 rounded-full bg-gradient-to-br from-[#00f0d6] to-[#7a2cff] badge-pulse" style={{ animationDelay: '0.5s' }} />

          <div className="flex flex-col md:flex-row justify-between md:items-start gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 border border-[#00f0d6]/30 flex items-center justify-center text-3xl animate-float icon-hover">🎓</div>
                <div>
                  <h3 className="font-bold text-xl text-slate-100 group-hover:text-glow transition-all">B.E — Computer Science</h3>
                  <p className="text-[#00f0d6] font-medium">Kongu Engineering College</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                <span className="px-4 py-1.5 rounded-full text-sm bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:border-[#00f0d6]/30 transition-colors">📅 2022 - 2026</span>
                <span className="px-4 py-1.5 rounded-full text-sm bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:border-[#00f0d6]/30 transition-colors">📍 Erode, Tamil Nadu</span>
              </div>
            </div>

            {/* Enhanced CGPA display */}
            <div className="px-6 py-4 rounded-xl bg-gradient-to-br from-[#7a2cff]/10 to-[#00f0d6]/10 border border-[#00f0d6]/30 text-center group-hover:border-[#00f0d6]/50 transition-colors">
              <div className="text-sm text-slate-400 mb-1">Current CGPA</div>
              <div className="text-4xl font-bold gradient-text">8.00</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
