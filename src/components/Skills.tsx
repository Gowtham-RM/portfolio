import { motion } from 'framer-motion'
import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-2xl font-semibold mb-6">
        Skills
      </motion.h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((skill, idx) => (
          <motion.div key={idx} whileHover={{ scale: 1.03 }} className="card p-4 rounded-lg flex items-center justify-center">
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
