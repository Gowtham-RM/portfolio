import { FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '../data'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        await new Promise(r => setTimeout(r, 1000))
        setIsSubmitting(false)
        setSubmitted(true)
        setForm({ name: '', email: '', message: '' })
        setTimeout(() => setSubmitted(false), 3000)
    }

    return (
        <section id="contact" className="py-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In <span className="gradient-text">Touch</span></h2>
                <p className="text-slate-400 max-w-2xl mx-auto">Have a project in mind? Let's talk!</p>
            </motion.div>

            <div className="grid lg:grid-cols-5 gap-8">
                <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                    <div className="card p-8 rounded-2xl border border-slate-700/50">
                        <h3 className="text-xl font-bold text-slate-100 mb-6">Let's Connect</h3>
                        <p className="text-slate-400 mb-8">I'm always excited to work on new projects!</p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 border border-slate-700/50 flex items-center justify-center text-xl">✉️</div>
                                <div><div className="text-xs text-slate-500">Email</div><a href={`mailto:${site.email}`} className="text-slate-200 hover:text-[#00f0d6] transition-colors">{site.email}</a></div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a2cff]/20 to-[#00f0d6]/20 border border-slate-700/50 flex items-center justify-center text-xl">📍</div>
                                <div><div className="text-xs text-slate-500">Location</div><div className="text-slate-200">Tamil Nadu, India</div></div>
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-slate-700/50">
                            <div className="text-sm text-slate-500 mb-4">Follow me</div>
                            <div className="flex gap-3">
                                <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-sm text-slate-400 hover:text-[#00f0d6] hover:border-[#00f0d6]/50 transition-all">GitHub</a>
                                <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-sm text-slate-400 hover:text-[#00f0d6] hover:border-[#00f0d6]/50 transition-all">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.form onSubmit={handleSubmit} className="lg:col-span-3 card p-8 rounded-2xl border border-slate-700/50" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                    <h3 className="text-xl font-bold text-slate-100 mb-6">Send a Message</h3>
                    <div className="space-y-5">
                        <div className="grid md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm text-slate-400 mb-2">Your Name</label>
                                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 focus:border-[#00f0d6] transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-2">Your Email</label>
                                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 focus:border-[#00f0d6] transition-all" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm text-slate-400 mb-2">Message</label>
                            <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Your message..." rows={5} className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 resize-none focus:border-[#00f0d6] transition-all" />
                        </div>
                        <button type="submit" disabled={isSubmitting} className="w-full py-4 rounded-xl bg-gradient-to-r from-[#7a2cff] to-[#00f0d6] text-black font-semibold disabled:opacity-50 hover:shadow-neon-glow transition-all flex items-center justify-center gap-2">
                            {isSubmitting ? 'Sending...' : submitted ? '✓ Sent!' : 'Send Message →'}
                        </button>
                    </div>
                </motion.form>
            </div>
        </section>
    )
}
