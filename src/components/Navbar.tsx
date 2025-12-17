import { motion } from 'framer-motion'
import { site } from '../data'

export default function Navbar() {
  const initial = site.name.charAt(0) || 'C'

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between py-6"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full shadow-neon-glow flex items-center justify-center overflow-hidden border border-[#0b7285] bg-gradient-to-br from-[#7a2cff] to-[#00f0d6]">
          {site.avatar ? (
            <img src={site.avatar} alt={`${site.name} avatar`} className="w-full h-full object-cover" />
          ) : (
            <span className="font-bold">{initial}</span>
          )}
        </div>
        <div>
          <div className="text-sm text-slate-300">{site.name}</div>
          <div className="text-xs text-slate-500">CSE Student</div>
        </div>
      </div>
      <nav className="hidden md:flex gap-6 items-center text-sm">
        <a className="neon-underline" href="#about">About</a>
        <a className="neon-underline" href="#skills">Skills</a>
        <a className="neon-underline" href="#projects">Projects</a>
        <a className="neon-underline" href="#contact">Contact</a>
        <a className="px-3 py-2 rounded-md border border-[#0b7285] text-sm" href={site.resume} download>
          Resume
        </a>
      </nav>
    </motion.header>
  )
}
