import { motion } from 'framer-motion'
import { site } from '../data'

export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <motion.footer className="mt-20 border-t border-slate-800/50 py-12 relative overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {/* Animated gradient divider */}
            <div className="absolute top-0 left-0 right-0 h-px wave-divider" />

            {/* Background subtle glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-gradient-to-t from-[#7a2cff]/5 to-transparent blur-3xl pointer-events-none" />

            <div className="grid md:grid-cols-3 gap-10 mb-10 relative z-10">
                <div>
                    <div className="flex items-center gap-3 mb-4 group">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] flex items-center justify-center text-black font-bold group-hover:shadow-neon-md transition-all badge-pulse">{site.name.charAt(0)}</div>
                        <span className="font-bold text-xl text-slate-100 group-hover:text-glow transition-all">{site.name}</span>
                    </div>
                    <p className="text-slate-400 text-sm">Full-stack developer passionate about creating beautiful web experiences.</p>
                </div>
                <div>
                    <h4 className="font-semibold text-slate-100 mb-4">Quick Links</h4>
                    <div className="grid grid-cols-2 gap-2">
                        {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="text-slate-400 hover:text-[#00f0d6] transition-colors text-sm py-1 animated-underline inline-block"
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-slate-100 mb-4">Get In Touch</h4>
                    <a href={`mailto:${site.email}`} className="text-slate-400 hover:text-[#00f0d6] transition-colors text-sm animated-underline inline-block">{site.email}</a>
                    <p className="text-slate-500 text-sm mt-2">📍 Tamil Nadu, India</p>
                </div>
            </div>

            <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
                <p className="text-slate-500 text-sm">© {year} <span className="text-[#00f0d6] text-glow">{site.name}</span>. All rights reserved.</p>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                    Built with <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>❤️</motion.span> using React + Vite
                </div>
                <a
                    href="#home"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-[#00f0d6] hover:border-[#00f0d6]/50 hover:shadow-neon-md transition-all text-sm group"
                >
                    Back to top <span className="group-hover:-translate-y-1 transition-transform">↑</span>
                </a>
            </div>
        </motion.footer>
    )
}
