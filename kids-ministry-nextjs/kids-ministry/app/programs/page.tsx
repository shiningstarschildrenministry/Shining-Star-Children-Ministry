import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

const programs = [
  {
    name: 'Little Lights',
    ages: 'Ages 0–2',
    icon: '🌙',
    color: 'from-grape to-purple-400',
    accent: 'bg-grape/10 border-grape/30',
    img: 'https://picsum.photos/seed/nursery1/600/400',
    desc: 'Our loving nursery provides a safe, warm, and engaging environment for our youngest members. Trained caregivers ensure babies and toddlers are nurtured, stimulated, and loved throughout each service.',
    highlights: ['Professional child-care staff', 'Age-appropriate toys & activities', 'Secure check-in system', 'Parent pager system', 'Biblical songs & stories'],
  },
  {
    name: 'Sunshine Kids',
    ages: 'Ages 3–5',
    icon: '☀️',
    color: 'from-sunshine to-orange-300',
    accent: 'bg-sunshine/15 border-sunshine/40',
    img: 'https://picsum.photos/seed/preschool2/600/400',
    desc: 'Preschoolers discover God\'s love through hands-on play, creative arts, and simple Bible stories told in ways their hearts can understand. Every class is an adventure filled with wonder!',
    highlights: ['Interactive Bible stories', 'Worship through movement', 'Arts & crafts', 'Prayer circles', 'Friendship-building activities'],
  },
  {
    name: 'Explorers',
    ages: 'Ages 6–8',
    icon: '🔭',
    color: 'from-sky to-teal-300',
    accent: 'bg-sky/10 border-sky/30',
    img: 'https://picsum.photos/seed/elementary1/600/400',
    desc: 'Early elementary children are curious explorers! Our Explorers program digs into Scripture with games, skits, experiments, and discussions that make biblical truth stick for a lifetime.',
    highlights: ['Deep-dive Bible lessons', 'Drama & skits', 'Group discussions', 'Service projects', 'Memory verse challenges'],
  },
  {
    name: 'Champions',
    ages: 'Ages 9–12',
    icon: '🏆',
    color: 'from-coral to-red-400',
    accent: 'bg-coral/10 border-coral/30',
    img: 'https://picsum.photos/seed/tweens1/600/400',
    desc: 'Upper elementary students are ready to go deeper. Champions tackles real questions, challenges kids to own their faith, and equips them for the transition to middle school and beyond.',
    highlights: ['Relevant topical studies', 'Small group mentorship', 'Leadership training', 'Community outreach', 'Parent connection nights'],
  },
]

const schedule = [
  { time: '8:45 AM', event: 'Doors Open & Welcome' },
  { time: '9:00 AM', event: 'First Service — All Programs' },
  { time: '10:15 AM', event: 'Break & Family Connection Time' },
  { time: '10:45 AM', event: 'Second Service — All Programs' },
  { time: '12:00 PM', event: 'Dismissal & Family Pickup' },
]

export default function Programs() {
  return (
    <div className="pt-20 bubble-bg">
      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <ScrollReveal>
          <h1 className="font-display text-5xl sm:text-6xl text-gray-800">Our Programs 🎯</h1>
          <p className="font-body text-xl text-gray-500 mt-4 max-w-2xl mx-auto">
            Four age-specific environments, each crafted to meet children where they are developmentally and spiritually.
          </p>
        </ScrollReveal>
      </section>

      {/* Programs */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto space-y-16">
          {programs.map((p, i) => (
            <ScrollReveal key={p.name} delay={100}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="rounded-4xl overflow-hidden shadow-xl">
                    <Image src={p.img} alt={p.name} width={600} height={400} className="w-full object-cover" />
                  </div>
                </div>
                <div className={i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${p.accent} mb-4`}>
                    <span className="text-xl">{p.icon}</span>
                    <span className="font-body font-700 text-sm text-gray-700">{p.ages}</span>
                  </div>
                  <h2 className="font-display text-4xl text-gray-800 mb-4">{p.name}</h2>
                  <p className="font-body text-gray-600 leading-relaxed mb-6">{p.desc}</p>
                  <ul className="space-y-2">
                    {p.highlights.map(h => (
                      <li key={h} className="flex items-center gap-2 font-body text-sm text-gray-600">
                        <span className="w-5 h-5 rounded-full bg-mint flex items-center justify-center text-white text-xs flex-shrink-0">✓</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Schedule */}
      <section className="py-20 px-4 bg-warm">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-display text-4xl text-gray-800">Sunday Schedule ⏰</h2>
            <p className="font-body text-gray-500 mt-2">What to expect when you visit us</p>
          </ScrollReveal>
          <div className="space-y-3">
            {schedule.map((s, i) => (
              <ScrollReveal key={s.time} delay={i * 80}>
                <div className="bg-white rounded-2xl px-6 py-4 flex items-center gap-4 shadow-sm border border-gray-100">
                  <span className="font-display text-coral text-lg w-28 flex-shrink-0">{s.time}</span>
                  <div className="w-2 h-2 rounded-full bg-sunshine flex-shrink-0" />
                  <span className="font-body text-gray-700 font-600">{s.event}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Register CTA */}
      <section className="py-20 px-4 text-center">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto">
            <span className="text-5xl block mb-4">🎒</span>
            <h2 className="font-display text-4xl text-gray-800 mb-4">Ready to Register?</h2>
            <p className="font-body text-gray-500 mb-8">First-time visitors can walk in without registration. For returning families, pre-register online to save time!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="px-8 py-4 bg-coral text-white rounded-full font-body font-700 text-lg shadow-lg hover:scale-105 transition-transform">
                Register Now 📝
              </Link>
              <Link href="/contact" className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-full font-body font-700 text-lg hover:scale-105 transition-transform">
                Ask a Question 💬
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}
