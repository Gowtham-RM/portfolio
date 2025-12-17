import { motion } from 'framer-motion'

export default function Education() {
  return (
    <section id="education">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-2xl font-semibold mb-6">
        Education
      </motion.h2>
      <div className="grid gap-4">
        <div className="card p-4 rounded-md">
          <div className="flex justify-between items-center">
            <div>
              <div className="font-medium">B.E — Computer Science</div>
              <div className="text-xs text-slate-400">Kongu Engineering College (expected 2026)</div>
            </div>
            <div className="text-sm">CGPA: 8.00</div>
          </div>
        </div>
      </div>
    </section>
  )
}
