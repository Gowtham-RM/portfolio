import { motion } from 'framer-motion'

const achievements = [
    { title: 'Oracle APEX Cloud Developer', desc: 'Certified Professional', icon: '🏆', color: '#f97316' },
    { title: 'Java Certification', desc: 'Oracle Certified', icon: '☕', color: '#ef4444' },
    { title: 'AI Inplant Training', desc: 'Artificial Intelligence', icon: '🤖', color: '#8b5cf6' }
]

export default function Achievements() {
    return (
        <section id="achievements" className="py-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & <span className="gradient-text">Achievements</span></h2>
                <p className="text-slate-400 max-w-2xl mx-auto">Professional certifications and accomplishments</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
                {achievements.map((item, idx) => (
                    <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                        whileHover={{ y: -8 }}
                        className="card p-6 rounded-2xl relative overflow-hidden group border border-slate-700/50 hover:border-opacity-50 transition-all"
                    >
                        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(to right, ${item.color}, ${item.color}80)` }} />
                        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform"
                            style={{ background: `${item.color}20`, border: `1px solid ${item.color}40` }}>
                            {item.icon}
                        </div>
                        <h3 className="font-bold text-lg text-slate-100 mb-2 group-hover:text-[#00f0d6] transition-colors">{item.title}</h3>
                        <p className="text-sm text-slate-400">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
