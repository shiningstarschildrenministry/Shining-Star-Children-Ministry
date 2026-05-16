import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'

const features = [
  { icon: '✝️', title: 'Faith-Centered',   desc: 'Every lesson is rooted in Scripture, helping children build a lasting foundation of faith and biblical truth.',          color: 'bg-coral/10 border-coral/30' },
  { icon: '🎉', title: 'Fun & Engaging',   desc: 'From worship dancing to craft projects, we make learning about Jesus an adventure kids look forward to every week.',   color: 'bg-sunshine/20 border-sunshine/40' },
  { icon: '🤝', title: 'Safe & Nurturing', desc: 'Our trained, background-checked volunteers create a secure environment where every child feels seen, loved, and valued.', color: 'bg-sky/10 border-sky/30' },
  { icon: '🌱', title: 'Growth-Focused',   desc: 'Age-appropriate programs help kids grow spiritually, socially, and emotionally at every stage of childhood.',            color: 'bg-mint/15 border-mint/35' },
]

const programs = [
  { name: 'Little Lights',  ages: 'Ages 0–2',  icon: '🌙', color: 'from-grape/80 to-purple-400',  img: 'https://picsum.photos/seed/babies/400/280' },
  { name: 'Sunshine Kids',  ages: 'Ages 3–5',  icon: '☀️', color: 'from-sunshine to-orange-300',  img: 'https://picsum.photos/seed/preschool/400/280' },
  { name: 'Explorers',      ages: 'Ages 6–8',  icon: '🔭', color: 'from-sky to-teal-300',          img: 'https://picsum.photos/seed/explore/400/280' },
  { name: 'Champions',      ages: 'Ages 9–12', icon: '🏆', color: 'from-coral to-red-400',         img: 'https://picsum.photos/seed/champion/400/280' },
]

const testimonials = [
  { name: 'Sarah M.',  role: 'Parent of 2', quote: 'My daughter asks every Saturday if it\'s Sunday yet — that\'s how much she loves Lighthouse Kids! The leaders are absolutely incredible.' },
  { name: 'David K.', role: 'Volunteer',    quote: 'Serving here changed my life as much as the kids\'. Watching children fall in love with Jesus is the greatest joy I\'ve ever experienced.' },
  { name: 'Lisa T.',  role: 'Parent',       quote: 'Our son used to be shy and withdrawn. After six months in Champions, he\'s confident, kind, and quotes Scripture at the dinner table!' },
]

export default function Home() {
  return (
    <div className="bubble-bg min-h-screen">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-48 h-48 bg-sunshine/30 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-coral/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-sky/20 rounded-full blur-2xl animate-float-slow" style={{animationDelay:'1s'}} />

        {/* Floating emojis */}
        <span className="absolute top-28 right-16 text-4xl animate-float" style={{animationDelay:'0.5s'}}>⭐</span>
        <span className="absolute top-48 left-20 text-3xl animate-float-slow" style={{animationDelay:'1s'}}>🎈</span>
        <span className="absolute bottom-32 left-1/4 text-3xl animate-float" style={{animationDelay:'1.5s'}}>🌈</span>
        <span className="absolute bottom-40 right-1/4 text-4xl animate-float-slow" style={{animationDelay:'2s'}}>❤️</span>
        <span className="absolute top-60 right-1/3 text-2xl animate-float" style={{animationDelay:'0.8s'}}>✨</span>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-block animate-fade-up">
            <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-body font-700 text-coral border border-coral/20 shadow-sm mb-6">
              <span className="animate-bounce-slow inline-block">🌟</span> Lighthouse Church · Kids Ministry
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-gray-800 leading-tight mt-4 animate-fade-up" style={{animationDelay:'0.1s'}}>
            Where Every Child<br/>
            <span className="text-coral">Shines Bright</span> 🌟
          </h1>

          <p className="font-body text-xl sm:text-2xl text-gray-600 mt-6 max-w-2xl mx-auto animate-fade-up" style={{animationDelay:'0.2s'}}>
            A joyful, safe, and Jesus-centered space for children ages 0–12 to discover faith, friendship, and purpose.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 animate-fade-up" style={{animationDelay:'0.3s'}}>
            <Link href="/programs" className="px-8 py-4 bg-coral text-white rounded-full font-body font-700 text-lg shadow-xl hover:bg-red-500 hover:scale-105 transition-all duration-200">
              Explore Programs 🎉
            </Link>
            <Link href="/contact" className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-800 rounded-full font-body font-700 text-lg shadow-md hover:bg-white hover:scale-105 transition-all duration-200 border border-gray-200">
              Visit Us Sunday →
            </Link>
          </div>

          <p className="font-body text-sm text-gray-500 mt-6 animate-fade-up" style={{animationDelay:'0.4s'}}>
            Sundays at 9:00 AM & 11:00 AM · All children welcome · No registration required for first visit
          </p>
        </div>

        {/* Scroll arrow */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center">
            <span className="text-gray-400 text-sm">↓</span>
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section className="bg-coral py-10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[
            { num: '500+', label: 'Kids Enrolled' },
            { num: '12+', label: 'Years of Ministry' },
            { num: '80+', label: 'Volunteers' },
            { num: '4', label: 'Age Programs' },
          ].map(s => (
            <div key={s.label}>
              <p className="font-display text-4xl">{s.num}</p>
              <p className="font-body text-sm opacity-90 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-14">
            <h2 className="font-display text-4xl sm:text-5xl text-gray-800">Why Lighthouse Kids? 💛</h2>
            <p className="font-body text-gray-500 mt-3 max-w-xl mx-auto">We believe every child deserves a ministry that meets them where they are.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 100}>
                <div className={`rounded-4xl p-7 border-2 ${f.color} bg-white card-lift h-full`}>
                  <span className="text-4xl block mb-4">{f.icon}</span>
                  <h3 className="font-display text-xl text-gray-800 mb-2">{f.title}</h3>
                  <p className="font-body text-gray-600 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS PREVIEW */}
      <section className="py-20 px-4 bg-warm">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-14">
            <h2 className="font-display text-4xl sm:text-5xl text-gray-800">Our Programs 🎨</h2>
            <p className="font-body text-gray-500 mt-3 max-w-xl mx-auto">Age-specific environments designed to meet kids exactly where they are in their journey.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((p, i) => (
              <ScrollReveal key={p.name} delay={i * 100}>
                <div className="rounded-4xl overflow-hidden shadow-lg card-lift bg-white">
                  <div className="relative h-44 overflow-hidden">
                    <Image src={p.img} alt={p.name} fill className="object-cover" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${p.color} opacity-60`} />
                    <span className="absolute top-4 right-4 text-3xl">{p.icon}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl text-gray-800">{p.name}</h3>
                    <p className="font-body text-sm text-gray-500 mt-1">{p.ages}</p>
                    <Link href="/programs" className="inline-block mt-3 text-coral font-body font-700 text-sm hover:underline">
                      Learn more →
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/programs" className="inline-block px-8 py-3 bg-sunshine text-gray-800 rounded-full font-body font-700 shadow-md hover:scale-105 transition-transform">
              See All Programs 🎯
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="text-center mb-14">
            <h2 className="font-display text-4xl sm:text-5xl text-gray-800">Stories of Light 💬</h2>
            <p className="font-body text-gray-500 mt-3 max-w-xl mx-auto">Hear from the families and volunteers whose lives have been touched.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 120}>
                <div className="bg-white rounded-4xl p-7 shadow-sm border border-gray-100 card-lift h-full flex flex-col">
                  <p className="font-body text-gray-600 leading-relaxed flex-1 italic">"{t.quote}"</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-coral to-sunshine flex items-center justify-center text-white font-display">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-body font-700 text-gray-800 text-sm">{t.name}</p>
                      <p className="font-body text-gray-400 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEER CTA */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="rounded-5xl bg-gradient-to-br from-coral via-red-400 to-sunshine p-12 text-center text-white relative overflow-hidden">
              {/* Decorative circles */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
              <div className="absolute top-1/2 right-20 w-20 h-20 bg-white/10 rounded-full" />

              <span className="text-6xl block mb-4 animate-bounce-slow">🙌</span>
              <h2 className="font-display text-4xl sm:text-5xl mb-4">Make a Difference Today</h2>
              <p className="font-body text-white/90 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Join our amazing team of volunteers and help shape the next generation of faith leaders. No experience necessary — just a willing heart!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 py-4 bg-white text-coral rounded-full font-body font-700 text-lg shadow-xl hover:scale-105 transition-transform">
                  Volunteer Now! 💪
                </Link>
                <Link href="/about" className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-body font-700 text-lg border border-white/40 hover:bg-white/30 transition-colors">
                  Learn More →
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
