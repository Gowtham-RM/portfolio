import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="pt-6">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-2xl font-semibold mb-4">
        About Me
      </motion.h2>
      <motion.div className="card p-6 rounded-xl" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
        <p className="text-slate-300">
          I’m a Computer Science Engineering student with a strong interest in web development, UI design, and problem-solving. I enjoy building clean, responsive, and user-friendly applications. I’m constantly learning new technologies and working on projects that help me grow as a developer. I’m currently exploring full-stack development and open to internships, collaborations, and real-world project opportunities.
        </p>
      </motion.div>
    </section>
  )
}
