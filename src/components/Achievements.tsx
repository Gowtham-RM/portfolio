import { motion } from 'framer-motion'

const achievements = [
  { title: 'Oracle APEX Cloud Developer', desc: 'Certified Professional', icon: '🏆', color: '#f97316' },
  { title: 'Java Certification', desc: 'Oracle Certified', icon: '☕', color: '#ef4444' },
  { title: 'AI Inplant Training', desc: 'Artificial Intelligence', icon: '🤖', color: '#8b5cf6' }
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-10 relative">
      {/* Background decorative element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-[#7a2cff]/5 to-[#00f0d6]/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & <span className="gradient-text">Achievements</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Professional certifications and accomplishments</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 relative z-10">
        {achievements.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="card p-6 rounded-2xl relative overflow-hidden group border border-slate-700/50 transition-all shine-effect"
            style={{ borderColor: `${item.color}20` }}
          >
            {/* Gradient top line */}
            <div
              className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
              style={{ background: `linear-gradient(to right, ${item.color}, ${item.color}80)` }}
            />

            {/* Floating icon */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform animate-float icon-hover"
              style={{
                background: `${item.color}20`,
                border: `1px solid ${item.color}40`,
                animationDelay: `${idx * 0.3}s`
              }}
            >
              {item.icon}
            </div>

            <h3 className="font-bold text-lg text-slate-100 mb-2 group-hover:text-[#00f0d6] transition-colors">{item.title}</h3>
            <p className="text-sm text-slate-400">{item.desc}</p>

            {/* Glow effect on hover */}
            <div
              className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"
              style={{ background: item.color }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
