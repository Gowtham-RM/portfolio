import { motion } from 'framer-motion'

export default function About() {
    return (
        <section id="about" className="py-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="gradient-text">Me</span></h2>
                <p className="text-slate-400 max-w-2xl mx-auto">Get to know more about my journey</p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8">
                <motion.div className="card p-8 rounded-2xl relative overflow-hidden group" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#7a2cff]/15 to-transparent rounded-bl-full" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 border border-[#00f0d6]/30 flex items-center justify-center text-2xl">👨‍💻</div>
                            <h3 className="text-xl font-bold text-slate-100">Who I Am</h3>
                        </div>
                        <p className="text-slate-300 text-lg leading-relaxed mb-4">
                            I'm a <span className="text-[#00f0d6] font-semibold">Computer Science Engineering student</span> with a passion for creating beautiful, functional web applications.
                        </p>
                        <p className="text-slate-400 leading-relaxed">
                            My journey in tech started with curiosity, evolving into a deep love for full-stack development and UI/UX design.
                        </p>
                    </div>
                </motion.div>

                <motion.div className="space-y-4" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                    {[
                        { icon: '🎨', title: 'Frontend Development', desc: 'Building responsive UIs with React' },
                        { icon: '⚙️', title: 'Backend Development', desc: 'Creating APIs with Node.js' },
                        { icon: '✨', title: 'UI/UX Design', desc: 'Designing intuitive interfaces' },
                        { icon: '🚀', title: 'Problem Solving', desc: 'Tackling complex challenges' },
                    ].map((item, idx) => (
                        <motion.div key={item.title} className="card p-5 rounded-xl flex items-start gap-4 group hover:border-[#00f0d6]/30 transition-all" whileHover={{ x: 8 }}>
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 border border-slate-700/50 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">{item.icon}</div>
                            <div>
                                <h4 className="font-semibold text-slate-100 group-hover:text-[#00f0d6] transition-colors">{item.title}</h4>
                                <p className="text-sm text-slate-400 mt-1">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
