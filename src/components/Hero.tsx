import { motion } from 'framer-motion'
import { site } from '../data'

export default function Hero() {
  return (
    <section id="home" className="pt-8 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
      <div>
        <motion.h1
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-extrabold leading-tight"
        >
          Hi, I am{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] whitespace-nowrap">
            {site.name}
          </span>
        </motion.h1>
        <motion.p
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-slate-300 max-w-xl"
        >
          A CSE student interested in building modern, responsive web applications and user-friendly interfaces. I enjoy working with React and front-end technologies, and I'm always learning new skills to improve my development process.
          Open to internships and collaborative projects.
        </motion.p>

        <div className="mt-6 flex gap-4">
          <a
            href={site.socials.github}
            className="px-4 py-2 rounded-md border border-slate-700 card hover:scale-105 transition"
          >
            GitHub
          </a>
          <a
            href={site.socials.linkedin}
            className="px-4 py-2 rounded-md border border-slate-700 card hover:scale-105 transition"
          >
            LinkedIn
          </a>
          <a
            href={site.socials.leetcode}
            className="px-4 py-2 rounded-md border border-slate-700 card hover:scale-105 transition"
          >
            LeetCode
          </a>
        </div>
      </div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="card p-6 rounded-2xl shadow-neon-md"
      >
        <div className="flex flex-col gap-4">
          <div className="w-40 h-40 rounded-full bg-[#071218] border border-[#0f2e33] flex items-center justify-center text-lg overflow-hidden">
            {site.avatar ? (
              <img src={site.avatar} alt={`${site.name} profile`} className="w-full h-full object-cover" />
            ) : (
              'Profile'
            )}
          </div>
          <div className="text-sm text-slate-300">Student | Developer</div>
          <div className="flex gap-3 text-xs text-slate-400">
            <div>Perambalur,TamilNadu</div>
            <div className="ml-auto">India</div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
