'use client'
import { useState } from 'react'
import ScrollReveal from '@/components/ScrollReveal'

const contactInfo = [
  { icon: '📍', label: 'Address',    value: '123 Grace Avenue, Sunshine Valley, CA 90210' },
  { icon: '📞', label: 'Phone',      value: '(555) 123-4567' },
  { icon: '✉️', label: 'Email',      value: 'kids@lighthousechurch.org' },
  { icon: '🕐', label: 'Hours',      value: 'Sundays 8:45 AM – 12:15 PM' },
]

const volunteerRoles = [
  'Nursery Caregiver',
  'Preschool Teacher',
  'Elementary Leader',
  'Worship Team',
  'Check-In Team',
  'Special Events',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [type, setType] = useState<'general' | 'volunteer'>('general')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="pt-20 bubble-bg min-h-screen">
      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <ScrollReveal>
          <h1 className="font-display text-5xl sm:text-6xl text-gray-800">Get In Touch 💌</h1>
          <p className="font-body text-xl text-gray-500 mt-4 max-w-2xl mx-auto">
            We'd love to hear from you! Whether you have questions, want to volunteer, or are ready to register your child.
          </p>
        </ScrollReveal>
      </section>

      <section className="px-4 pb-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info panel */}
          <div className="lg:col-span-2 space-y-5">
            <ScrollReveal>
              {contactInfo.map(info => (
                <div key={info.label} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex gap-4 items-start card-lift">
                  <span className="text-2xl">{info.icon}</span>
                  <div>
                    <p className="font-body font-700 text-sm text-gray-400">{info.label}</p>
                    <p className="font-body text-gray-700 mt-0.5">{info.value}</p>
                  </div>
                </div>
              ))}
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="bg-gradient-to-br from-coral/10 to-sunshine/20 rounded-3xl p-6 border border-coral/20">
                <span className="text-3xl block mb-3">🙌</span>
                <h3 className="font-display text-xl text-gray-800 mb-2">Want to Volunteer?</h3>
                <p className="font-body text-sm text-gray-600 leading-relaxed">
                  We're always looking for passionate people to join our team! Click "Volunteer Inquiry" in the form to get started.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-display text-lg text-gray-800 mb-3">Find Us</h3>
                <div className="rounded-2xl overflow-hidden h-36 bg-gray-100 flex items-center justify-center">
                  <span className="font-body text-gray-400 text-sm">📍 Map Embed Placeholder</span>
                </div>
                <p className="font-body text-xs text-gray-400 mt-2 text-center">123 Grace Avenue, Sunshine Valley, CA</p>
              </div>
            </ScrollReveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ScrollReveal delay={100}>
              <div className="bg-white rounded-4xl shadow-lg border border-gray-100 p-8 sm:p-10">
                {submitted ? (
                  <div className="text-center py-12">
                    <span className="text-7xl block mb-4 animate-bounce">🎉</span>
                    <h2 className="font-display text-3xl text-gray-800 mb-3">Message Sent!</h2>
                    <p className="font-body text-gray-500 max-w-sm mx-auto">Thank you for reaching out! Our team will get back to you within 24–48 hours.</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 px-6 py-2 bg-coral text-white rounded-full font-body font-700 text-sm hover:scale-105 transition-transform"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Toggle */}
                    <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-full">
                      <button
                        onClick={() => setType('general')}
                        className={`flex-1 py-2 rounded-full font-body font-700 text-sm transition-all ${type === 'general' ? 'bg-white shadow text-gray-800' : 'text-gray-500'}`}
                      >
                        General Inquiry
                      </button>
                      <button
                        onClick={() => setType('volunteer')}
                        className={`flex-1 py-2 rounded-full font-body font-700 text-sm transition-all ${type === 'volunteer' ? 'bg-white shadow text-gray-800' : 'text-gray-500'}`}
                      >
                        Volunteer Inquiry
                      </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block font-body font-700 text-sm text-gray-700 mb-1">First Name *</label>
                          <input required type="text" placeholder="Sarah" className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-body focus:outline-none focus:border-coral transition-colors" />
                        </div>
                        <div>
                          <label className="block font-body font-700 text-sm text-gray-700 mb-1">Last Name *</label>
                          <input required type="text" placeholder="Johnson" className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-body focus:outline-none focus:border-coral transition-colors" />
                        </div>
                      </div>

                      <div>
                        <label className="block font-body font-700 text-sm text-gray-700 mb-1">Email Address *</label>
                        <input required type="email" placeholder="sarah@email.com" className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-body focus:outline-none focus:border-coral transition-colors" />
                      </div>

                      <div>
                        <label className="block font-body font-700 text-sm text-gray-700 mb-1">Phone Number</label>
                        <input type="tel" placeholder="(555) 000-0000" className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-body focus:outline-none focus:border-coral transition-colors" />
                      </div>

                      {type === 'volunteer' && (
                        <div>
                          <label className="block font-body font-700 text-sm text-gray-700 mb-2">Areas of Interest</label>
                          <div className="flex flex-wrap gap-2">
                            {volunteerRoles.map(role => (
                              <label key={role} className="flex items-center gap-1.5 cursor-pointer">
                                <input type="checkbox" className="accent-coral w-4 h-4" />
                                <span className="font-body text-sm text-gray-600">{role}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      )}

                      {type === 'general' && (
                        <div>
                          <label className="block font-body font-700 text-sm text-gray-700 mb-1">Child's Age Group</label>
                          <select className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-body focus:outline-none focus:border-coral transition-colors bg-white">
                            <option value="">Select age group</option>
                            <option>Little Lights (0–2)</option>
                            <option>Sunshine Kids (3–5)</option>
                            <option>Explorers (6–8)</option>
                            <option>Champions (9–12)</option>
                            <option>Multiple / General Question</option>
                          </select>
                        </div>
                      )}

                      <div>
                        <label className="block font-body font-700 text-sm text-gray-700 mb-1">Message *</label>
                        <textarea required rows={4} placeholder="Tell us how we can help..." className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-body focus:outline-none focus:border-coral transition-colors resize-none" />
                      </div>

                      <button type="submit" className="w-full py-4 bg-coral text-white rounded-full font-body font-700 text-lg shadow-lg hover:bg-red-500 hover:scale-[1.02] transition-all">
                        Send Message ✉️
                      </button>
                    </form>
                  </>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
