import { FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '../data'

type FormState = {
  name: string
  email: string
  message: string
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // placeholder: integrate with email service or backend
    alert('Thanks! Message saved locally — integrate with backend to send.')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-2xl font-semibold mb-6">
        Contact
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6 rounded-xl">
          <div className="text-slate-300">Email</div>
          <div className="font-medium">{site.email}</div>

          <div className="mt-6 text-slate-300">Socials</div>
          <div className="flex gap-3 mt-2">
            <a href={site.socials.github}>GitHub</a>
            <a href={site.socials.linkedin}>LinkedIn</a>
            <a href={site.socials.leetcode}>LeetCode</a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 rounded-xl">
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full p-3 mb-3 rounded bg-transparent border border-slate-700"
          />
          <input
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Your email"
            className="w-full p-3 mb-3 rounded bg-transparent border border-slate-700"
          />
          <textarea
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Message"
            className="w-full p-3 mb-3 rounded bg-transparent border border-slate-700 h-28"
          />
          <button className="px-4 py-2 rounded bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black font-medium">Send</button>
        </form>
      </div>
    </section>
  )
}
