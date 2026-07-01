import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      toast.success("Message sent! We'll get back to you within 24 hours.")
      setForm({ name: '', email: '', subject: '', message: '' })
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20 px-4 text-center">
        <h1 className="text-4xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-indigo-100 text-lg max-w-xl mx-auto">Have questions? We're here to help. Reach out to our team anytime.</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Info */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Get in Touch</h2>
            {[
              { icon: FiMail, title: 'Email', value: 'support@.com' },
              { icon: FiPhone, title: 'Phone', value: '+91 (800) 123-4567' },
              { icon: FiMapPin, title: 'Office', value: 'Bangalore, Karnataka, India' },
            ].map(({ icon: Icon, title, value }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 flex-shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white text-sm">{title}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-2 card p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Your Name</label>
                  <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required className="input-field" placeholder="John Doe" />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required className="input-field" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label className="label">Subject</label>
                <input value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} required className="input-field" placeholder="How can we help?" />
              </div>
              <div>
                <label className="label">Message</label>
                <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} required rows={5} className="input-field resize-none" placeholder="Tell us more..." />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                <FiSend size={16} /> {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
