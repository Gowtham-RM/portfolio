import { motion } from 'framer-motion'
import { site } from '../data'

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
}

export default function Hero() {
    return (
        <section id="home" className="min-h-[85vh] flex items-center py-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 w-full">
                <motion.div variants={containerVariants} initial="hidden" animate="visible">
                    <motion.div variants={itemVariants} className="mb-6">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-[#7a2cff]/20 to-[#00f0d6]/20 border border-[#00f0d6]/30 text-[#00f0d6]">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            Available for opportunities
                        </span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1]">
                        Hi, I'm <span className="gradient-text">{site.name}</span>
                    </motion.h1>

                    <motion.div variants={itemVariants} className="mt-4 flex flex-wrap items-center gap-3 text-xl text-slate-400">
                        <span className="text-slate-200 font-medium">CSE Student</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00f0d6]" />
                        <span className="text-slate-200 font-medium">Developer</span>
                    </motion.div>

                    <motion.p variants={itemVariants} className="mt-6 text-slate-400 max-w-xl text-lg leading-relaxed">
                        Passionate about crafting modern, responsive web applications with beautiful user interfaces.
                    </motion.p>

                    <motion.div variants={itemVariants} className="mt-10 flex flex-wrap gap-4">
                        <a href="#projects" className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black font-semibold hover:shadow-neon-glow transition-all">
                            View My Work →
                        </a>
                        <a href="#contact" className="px-8 py-4 rounded-xl border-2 border-slate-700 text-slate-200 font-semibold hover:border-[#00f0d6]/50 hover:text-[#00f0d6] transition-all bg-slate-800/30">
                            Get In Touch
                        </a>
                    </motion.div>

                    <motion.div variants={itemVariants} className="mt-10 flex items-center gap-4">
                        <span className="text-sm text-slate-500">Find me on</span>
                        <div className="flex gap-3">
                            <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-[#00f0d6] hover:border-[#00f0d6]/50 transition-all">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                            </a>
                            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-[#00f0d6] hover:border-[#00f0d6]/50 transition-all">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                            </a>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="flex justify-center lg:justify-end">
                    <div className="card p-8 rounded-3xl shadow-neon-md relative group hover:shadow-neon-intense transition-all duration-500 border border-slate-700/50">
                        <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-gradient-to-br from-[#7a2cff] to-[#00f0d6] animate-pulse" />
                        <div className="flex flex-col items-center gap-6">
                            <div className="w-52 h-52 rounded-full bg-gradient-to-br from-[#0b1a26] to-[#071218] border-2 border-[#0f2e33] flex items-center justify-center overflow-hidden group-hover:border-[#00f0d6]/40 transition-colors">
                                {site.avatar ? (
                                    <img src={site.avatar} alt={site.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                ) : (
                                    <span className="text-6xl font-bold gradient-text">{site.name.charAt(0)}</span>
                                )}
                            </div>
                            <div className="text-center">
                                <div className="text-xl font-bold text-slate-100">{site.name}</div>
                                <div className="text-[#00f0d6] font-medium mt-1">Full-Stack Developer</div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 px-5 py-2.5 rounded-full">
                                📍 Tamil Nadu, India
                            </div>

                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
