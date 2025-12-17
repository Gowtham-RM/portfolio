import { motion } from 'framer-motion'

export default function Achievements() {
  return (
    <section id="achievements">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-2xl font-semibold mb-6">
        Certification & Achievements
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-4 rounded-md">Completed Oracle APEX Cloud Developer Certified Professional</div>
        <div className="card p-4 rounded-md">Completed Java Certification in Oracle</div>
        <div className="card p-4 rounded-md">Completed Inplant Training (Artificial Intelligence)</div>
      </div>
    </section>
  )
}
