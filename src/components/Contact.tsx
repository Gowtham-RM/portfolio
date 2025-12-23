import { type FormEvent, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { site } from '../data'

// ⚠️ IMPORTANT: Replace these with your EmailJS credentials
// Get these from https://www.emailjs.com/
const EMAILJS_SERVICE_ID = 'service_ljdffsu'      // Gmail service
const EMAILJS_TEMPLATE_ID = 'template_50vthhd'    // Contact form template
const EMAILJS_PUBLIC_KEY = 'jPaRCQmTu0y73fEpH'   // EmailJS public key

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(false)

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      )
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitted(false), 3000)
    } catch (err) {
      console.error('EmailJS Error:', err)
      setError(true)
      setTimeout(() => setError(false), 3000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-10 relative">
      {/* Background decorative elements */}
      <div className="absolute top-20 -left-32 w-64 h-64 bg-gradient-to-br from-[#7a2cff]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 -right-32 w-64 h-64 bg-gradient-to-br from-[#00f0d6]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In <span className="gradient-text">Touch</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Have a project in mind? Let's talk!</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 relative z-10 items-stretch">
        <motion.div className="flex" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="card p-8 rounded-2xl border border-slate-700/50 shine-effect w-full flex flex-col">
            <h3 className="text-xl font-bold text-slate-100 mb-6">Let's Connect</h3>
            <p className="text-slate-400 mb-8">I'm always excited to work on new projects!</p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 border border-slate-700/50 flex items-center justify-center text-xl group-hover:scale-110 transition-transform icon-hover">✉️</div>
                <div>
                  <div className="text-xs text-slate-500">Email</div>
                  <a href={`mailto:${site.email}`} className="text-slate-200 hover:text-[#00f0d6] transition-colors animated-underline">{site.email}</a>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 border border-slate-700/50 flex items-center justify-center text-xl group-hover:scale-110 transition-transform icon-hover">📍</div>
                <div>
                  <div className="text-xs text-slate-500">Location</div>
                  <div className="text-slate-200">Perambalur, Tamil Nadu, India</div>
                </div>
              </div>
            </div>
            <div className="mt-auto pt-6 border-t border-slate-700/50 relative z-10">
              <div className="text-sm text-slate-500 mb-4">Follow me</div>
              <div className="flex gap-3 flex-wrap">
                <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-sm text-slate-400 hover:text-[#00f0d6] hover:border-[#00f0d6]/50 hover:shadow-neon-md transition-all">GitHub</a>
                <a href={site.socials.leetcode} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-sm text-slate-400 hover:text-[#FFA116] hover:border-[#FFA116]/50 hover:shadow-[0_0_15px_rgba(255,161,22,0.2)] transition-all">LeetCode</a>
                <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-sm text-slate-400 hover:text-[#0077b5] hover:border-[#0077b5]/50 hover:shadow-[0_0_15px_rgba(0,119,181,0.2)] transition-all">LinkedIn</a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form ref={formRef} onSubmit={handleSubmit} className="card p-8 rounded-2xl border border-slate-700/50 shine-effect flex flex-col relative" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          {/* Hidden field for time */}
          <input type="hidden" name="time" value={new Date().toLocaleString()} />
          <h3 className="text-xl font-bold text-slate-100 mb-6">Send a Message</h3>
          <div className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="group">
                <label className="block text-sm text-slate-400 mb-2 group-focus-within:text-[#00f0d6] transition-colors">Your Name</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 focus:border-[#00f0d6] focus:shadow-[0_0_15px_rgba(0,240,214,0.15)] transition-all focus-glow"
                />
              </div>
              <div className="group">
                <label className="block text-sm text-slate-400 mb-2 group-focus-within:text-[#00f0d6] transition-colors">Your Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 focus:border-[#00f0d6] focus:shadow-[0_0_15px_rgba(0,240,214,0.15)] transition-all focus-glow"
                />
              </div>
            </div>
            <div className="group">
              <label className="block text-sm text-slate-400 mb-2 group-focus-within:text-[#00f0d6] transition-colors">Message</label>
              <textarea
                required
                name="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Your message..."
                rows={5}
                className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 resize-none focus:border-[#00f0d6] focus:shadow-[0_0_15px_rgba(0,240,214,0.15)] transition-all focus-glow"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black font-semibold disabled:opacity-50 hover:shadow-neon-glow transition-all flex items-center justify-center gap-2 shimmer-btn"
            >
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Sending...
                </>
              ) : error ? (
                <>❌ Failed to send. Try again!</>
              ) : submitted ? (
                <>✓ Sent Successfully!</>
              ) : (
                <>Send Message →</>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
