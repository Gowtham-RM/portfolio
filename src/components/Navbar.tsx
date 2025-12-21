import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { site } from '../data'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' }
]

export default function Navbar() {
  const initial = site.name.charAt(0) || 'C'
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Update active section based on scroll position
      const sections = navLinks.map(link => link.href.slice(1))
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled
            ? 'py-3 px-6 md:px-16 lg:px-24 bg-[#071018]/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
            : 'py-6 px-6 md:px-16 lg:px-24 bg-transparent'
          }`}
      >
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="relative w-10 h-10 rounded-full shadow-neon-glow flex items-center justify-center overflow-hidden border border-[#0b7285] bg-gradient-to-br from-[#7a2cff] to-[#00f0d6]"
              animate={{
                boxShadow: [
                  '0 0 15px rgba(0,240,214,0.3)',
                  '0 0 25px rgba(122,44,255,0.4)',
                  '0 0 15px rgba(0,240,214,0.3)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {site.avatar ? (
                <img src={site.avatar} alt={`${site.name} avatar`} className="w-full h-full object-cover" />
              ) : (
                <span className="font-bold">{initial}</span>
              )}
              {/* Animated ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-[#00f0d6]/50"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            <div className="hidden sm:block">
              <motion.div
                className="text-sm font-medium text-white group-hover:text-[#00f0d6] transition-colors"
              >
                {site.name}
              </motion.div>
              <div className="text-xs text-slate-500">CSE Student</div>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-1 items-center bg-white/5 backdrop-blur-sm rounded-full px-2 py-1.5 border border-white/10">
            {navLinks.map((link, idx) => (
              <motion.a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeSection === link.href.slice(1)
                    ? 'text-[#00f0d6]'
                    : 'text-slate-300 hover:text-white'
                  }`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {activeSection === link.href.slice(1) && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute inset-0 bg-gradient-to-r from-[#7a2cff]/20 to-[#00f0d6]/20 rounded-full border border-[#00f0d6]/30"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </motion.a>
            ))}
            <motion.a
              href={site.resume}
              download
              className="ml-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black text-sm font-semibold hover:shadow-neon-glow transition-all"
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0,240,214,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              Resume
            </motion.a>
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <motion.span
                className="w-full h-0.5 bg-white rounded-full origin-left"
                animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? -2 : 0 }}
              />
              <motion.span
                className="w-full h-0.5 bg-white rounded-full"
                animate={{ opacity: isMobileMenuOpen ? 0 : 1, x: isMobileMenuOpen ? -10 : 0 }}
              />
              <motion.span
                className="w-full h-0.5 bg-white rounded-full origin-left"
                animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? 2 : 0 }}
              />
            </div>
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 z-30 md:hidden mx-4 mt-2"
          >
            <div className="bg-[#0a1520]/95 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              <nav className="flex flex-col p-4 gap-2">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeSection === link.href.slice(1)
                        ? 'bg-gradient-to-r from-[#7a2cff]/20 to-[#00f0d6]/20 text-[#00f0d6] border border-[#00f0d6]/30'
                        : 'text-slate-300 hover:bg-white/5'
                      }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    {link.name}
                  </motion.a>
                ))}
                <motion.a
                  href={site.resume}
                  download
                  className="mt-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black text-sm font-semibold text-center"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                >
                  Download Resume
                </motion.a>
              </nav>

              {/* Social links in mobile menu */}
              <div className="border-t border-white/10 p-4">
                <div className="flex justify-center gap-4">
                  {Object.entries(site.socials).map(([name, url]) => (
                    <motion.a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-[#00f0d6] hover:border-[#00f0d6]/50 transition-all"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <span className="text-xs font-medium uppercase">{name.slice(0, 2)}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-20" />
    </>
  )
}
