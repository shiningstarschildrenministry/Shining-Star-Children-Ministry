import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

const team = [
  { name: 'Pastor Joy Williams',   role: 'Kids Ministry Director', bio: 'With 15 years of children\'s ministry experience, Joy brings boundless energy and deep compassion to every program.', img: 'https://picsum.photos/seed/joy/200/200' },
  { name: 'Marcus Thompson',       role: 'Worship Leader',          bio: 'Marcus leads our kids in joyful, Spirit-filled worship every Sunday, making music accessible and fun for all ages.',   img: 'https://picsum.photos/seed/marcus/200/200' },
  { name: 'Elena Rodriguez',       role: 'Nursery Coordinator',     bio: 'Elena ensures our tiniest members are cared for with warmth, love, and professional expertise in early childhood.',    img: 'https://picsum.photos/seed/elena/200/200' },
  { name: 'Tyler and Beth Park',   role: 'Elementary Directors',    bio: 'This dynamic duo has been transforming the elementary experience for over 8 years with creativity and heart.',          img: 'https://picsum.photos/seed/tyler/200/200' },
]

const values = [
  { icon: '📖', title: 'Scripture-Based',      desc: 'Everything we teach is grounded in the truth of God\'s Word.' },
  { icon: '❤️', title: 'Love-Driven',          desc: 'We love every child unconditionally, just as Jesus loves us.' },
  { icon: '🎯', title: 'Purpose-Filled',        desc: 'Helping kids discover their God-given calling and gifts.' },
  { icon: '🛡️', title: 'Safe Environment',      desc: 'Rigorous safety standards and background-checked volunteers.' },
  { icon: '🌍', title: 'Inclusive Community',   desc: 'Every child, every background — all welcome here.' },
  { icon: '🌱', title: 'Holistic Growth',       desc: 'Nurturing spiritual, emotional, and social development.' },
]

export default function About() {
  return (
    <div className="pt-20 bubble-bg">
      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <ScrollReveal>
          <h1 className="font-display text-5xl sm:text-6xl text-gray-800">Our Story 📖</h1>
          <p className="font-body text-xl text-gray-500 mt-4 max-w-2xl mx-auto">
            Lighthouse Kids Ministry began with a simple belief: every child deserves to know they are loved by God.
          </p>
        </ScrollReveal>
      </section>

      {/* Story */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="rounded-4xl overflow-hidden shadow-2xl">
              <Image src="https://picsum.photos/seed/ministry-story/700/500" alt="Ministry story" width={700} height={500} className="w-full object-cover" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <div>
              <span className="inline-block bg-sunshine/30 text-gray-700 px-4 py-1 rounded-full text-sm font-body font-700 mb-4">Est. 2012</span>
              <h2 className="font-display text-4xl text-gray-800 mb-5">Where It All Began</h2>
              <p className="font-body text-gray-600 leading-relaxed mb-4">
                Lighthouse Kids was born in a small classroom with 12 children and a handful of dedicated volunteers who shared a dream — that every child in their community would experience the love and grace of Jesus Christ.
              </p>
              <p className="font-body text-gray-600 leading-relaxed mb-4">
                Over a decade later, our ministry has grown to serve over 500 children weekly across four age-specific programs. But our heart hasn't changed: we still believe that a single encounter with Jesus can transform a child's entire life.
              </p>
              <p className="font-body text-gray-600 leading-relaxed">
                We partner closely with parents, because we know that real discipleship happens at home. Our role is to equip, inspire, and support families on their faith journey together.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-warm">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="text-center mb-14">
            <h2 className="font-display text-4xl sm:text-5xl text-gray-800">What We Believe 🌟</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 80}>
                <div className="bg-white rounded-4xl p-7 shadow-sm card-lift border border-gray-100 flex gap-4">
                  <span className="text-3xl flex-shrink-0">{v.icon}</span>
                  <div>
                    <h3 className="font-display text-lg text-gray-800">{v.title}</h3>
                    <p className="font-body text-sm text-gray-500 mt-1 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="text-center mb-14">
            <h2 className="font-display text-4xl sm:text-5xl text-gray-800">Meet Our Team 👋</h2>
            <p className="font-body text-gray-500 mt-3 max-w-xl mx-auto">Passionate, trained, and Spirit-led — our team pours their hearts into every Sunday.</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 100}>
                <div className="bg-white rounded-4xl overflow-hidden shadow-sm card-lift border border-gray-100 text-center p-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 ring-4 ring-sunshine/40">
                    <Image src={member.img} alt={member.name} width={96} height={96} className="object-cover w-full h-full" />
                  </div>
                  <h3 className="font-display text-lg text-gray-800">{member.name}</h3>
                  <p className="font-body text-xs text-coral font-700 mt-1">{member.role}</p>
                  <p className="font-body text-sm text-gray-500 mt-3 leading-relaxed">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-4xl text-gray-800 mb-4">Ready to Be Part of Something Beautiful? ✨</h2>
            <p className="font-body text-gray-500 mb-8">Join our growing family of faith. First visit is always free and no registration required.</p>
            <Link href="/contact" className="inline-block px-10 py-4 bg-coral text-white rounded-full font-body font-700 text-lg shadow-xl hover:scale-105 transition-transform">
              Get In Touch 💌
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}
