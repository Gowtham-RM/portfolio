import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { site } from '../data'

const roles = ['Developer', 'Designer', 'Problem Solver', 'Tech Enthusiast']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  const socialLinks = [
    { name: 'GitHub', url: site.socials.github, icon: '⌘' },
    { name: 'LinkedIn', url: site.socials.linkedin, icon: '◎' },
    { name: 'LeetCode', url: site.socials.leetcode, icon: '⟡' }
  ]

  return (
    <section id="home" className="min-h-[85vh] pt-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 relative">
      {/* Left content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10"
      >
        {/* Status badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#7a2cff]/10 to-[#00f0d6]/10 border border-[#00f0d6]/20 mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0d6] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f0d6]"></span>
          </span>
          <span className="text-sm text-[#00f0d6]">Open to opportunities</span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
        >
          Hi, I am{' '}
          <span className="relative">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] whitespace-nowrap">
              {site.name}
            </span>
            <motion.span
              className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
            />
          </span>
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="mt-4 text-xl md:text-2xl text-slate-400 h-8"
        >
          A{' '}
          <span className="text-white font-medium">
            {displayText}
            <motion.span
              className="inline-block w-0.5 h-6 bg-[#00f0d6] ml-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </span>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mt-6 text-slate-400 max-w-xl leading-relaxed text-lg"
        >
          A CSE student passionate about building modern, responsive web applications
          and user-friendly interfaces. I enjoy working with React and front-end technologies,
          constantly learning new skills to improve my development process.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-4">
          <motion.a
            href="#contact"
            className="group relative px-6 py-3 rounded-xl bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black font-semibold overflow-hidden"
            whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(0,240,214,0.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10">Get in Touch</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#00f0d6] to-[#7a2cff]"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          <motion.a
            href="#projects"
            className="px-6 py-3 rounded-xl border-2 border-slate-700 text-white font-semibold hover:border-[#00f0d6]/50 hover:bg-[#00f0d6]/5 transition-all"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={itemVariants} className="mt-10 flex gap-4">
          {socialLinks.map((social, idx) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + idx * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.1, y: -4, borderColor: 'rgba(0,240,214,0.5)' }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="text-lg text-slate-400 group-hover:text-[#00f0d6] transition-colors">{social.icon}</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
              {/* Tooltip */}
              <motion.span
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-white/10 text-xs text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {social.name}
              </motion.span>
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Right content - Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, x: 50 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
        className="relative"
      >
        {/* Decorative elements */}
        <motion.div
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#7a2cff]/20 to-transparent blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-gradient-to-br from-[#00f0d6]/20 to-transparent blur-2xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <motion.div
          className="relative card p-8 rounded-3xl shadow-2xl border border-white/10 backdrop-blur-xl overflow-hidden"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          {/* Gradient border animation */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(0,240,214,0.1), transparent)',
              backgroundSize: '200% 100%'
            }}
            animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />

          <div className="relative flex flex-col items-center gap-6">
            {/* Profile Image with animated ring */}
            <div className="relative">
              <motion.div
                className="absolute -inset-3 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #7a2cff, #00f0d6, #7a2cff)',
                  backgroundSize: '200% 100%'
                }}
                animate={{ backgroundPosition: ['0% 0', '200% 0'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute -inset-2 rounded-full bg-[#071018]"
              />
              <motion.div
                className="relative w-44 h-44 rounded-full bg-gradient-to-br from-[#0b1a26] to-[#0f2e33] border-2 border-white/10 flex items-center justify-center overflow-hidden"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(0,240,214,0.2)',
                    '0 0 40px rgba(122,44,255,0.3)',
                    '0 0 20px rgba(0,240,214,0.2)'
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {site.avatar ? (
                  <img src={site.avatar} alt={`${site.name} profile`} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl">👨‍💻</span>
                )}
              </motion.div>

              {/* Status indicator */}
              <motion.div
                className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-[#00f0d6] border-4 border-[#071018]"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            <div className="text-center">
              <h3 className="text-xl font-bold text-white">{site.name}</h3>
              <p className="text-[#00f0d6] font-medium">Student | Developer</p>
            </div>

            {/* Stats */}
            <div className="w-full grid grid-cols-3 gap-4 mt-2">
              {[
                { label: 'Projects', value: '10+' },
                { label: 'Skills', value: '15+' },
                { label: 'Experience', value: '2Y' }
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-3 rounded-xl bg-white/5 border border-white/5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + idx * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(0,240,214,0.05)' }}
                >
                  <div className="text-lg font-bold text-[#00f0d6]">{stat.value}</div>
                  <div className="text-xs text-slate-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span className="text-[#00f0d6]">📍</span>
              <span>Perambalur, Tamil Nadu, India</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs text-slate-500">Scroll Down</span>
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-slate-700 flex justify-center pt-2"
          animate={{ borderColor: ['rgba(100,116,139,0.5)', 'rgba(0,240,214,0.5)', 'rgba(100,116,139,0.5)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-3 rounded-full bg-[#00f0d6]"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
