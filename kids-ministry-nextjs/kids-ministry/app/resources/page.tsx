import ScrollReveal from '@/components/ScrollReveal'

const resources = [
  {
    category: 'For Parents',
    color: 'bg-coral/10 border-coral/20',
    headerColor: 'text-coral',
    icon: '👨‍👩‍👧',
    items: [
      { title: 'Family Devotional Guide', desc: 'Weekly devotions that match our Sunday curriculum — perfect for family dinners.', type: 'PDF Download', icon: '📄' },
      { title: 'Parenting with Faith', desc: 'A 4-week video series on raising faith-filled children in today\'s world.', type: 'Video Series', icon: '🎥' },
      { title: 'Monthly Newsletter', desc: 'Stay up-to-date on upcoming events, sermon series, and volunteer opportunities.', type: 'Subscribe', icon: '✉️' },
      { title: 'Parent Prayer Cards', desc: 'Scripture-based prayer cards for your child, organized by age group.', type: 'PDF Download', icon: '🙏' },
    ],
  },
  {
    category: 'For Kids',
    color: 'bg-sunshine/15 border-sunshine/30',
    headerColor: 'text-orange-500',
    icon: '🧒',
    items: [
      { title: 'Bible Coloring Pages', desc: 'Printable coloring sheets that bring this week\'s Bible story to life with color.', type: 'PDF Download', icon: '🎨' },
      { title: 'Worship Playlist', desc: 'Our top kid-friendly worship songs to keep the joy going at home.', type: 'Spotify Playlist', icon: '🎵' },
      { title: 'Activity Sheets', desc: 'Fun puzzles, word searches, and games based on our weekly Scripture memory.', type: 'PDF Download', icon: '🧩' },
      { title: 'Story Time Videos', desc: 'Animated Bible stories told in ways that captivate every young heart.', type: 'Video Library', icon: '📺' },
    ],
  },
  {
    category: 'For Volunteers',
    color: 'bg-sky/10 border-sky/20',
    headerColor: 'text-sky',
    icon: '🤝',
    items: [
      { title: 'Volunteer Handbook', desc: 'Everything you need to know about serving in our kids\' ministry safely and effectively.', type: 'PDF Download', icon: '📋' },
      { title: 'Lesson Plans Library', desc: 'Access our full library of lesson plans, object lessons, and game ideas.', type: 'Online Access', icon: '📚' },
      { title: 'Training Videos', desc: 'On-demand training on child safety, classroom management, and spiritual discipleship.', type: 'Video Series', icon: '🎓' },
      { title: 'Volunteer Portal', desc: 'Sign up for service dates, track your hours, and connect with your team lead.', type: 'Login Required', icon: '🔐' },
    ],
  },
]

const upcomingEvents = [
  { date: 'June 7',   title: 'VBS Registration Opens',        desc: 'Vacation Bible School 2025 — "Uncharted: Finding Your Way with God!"' },
  { date: 'June 15',  title: 'Family Fun Day',                 desc: 'An afternoon of games, food, and fellowship for the whole family.' },
  { date: 'July 14',  title: 'Parent Orientation Night',       desc: 'Meet the team and learn all about what your kids are learning.' },
  { date: 'Aug 3',    title: 'Back to School Bash',            desc: 'Celebrate the new school year with a prayer send-off for all students.' },
]

export default function Resources() {
  return (
    <div className="pt-20 bubble-bg min-h-screen">
      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <ScrollReveal>
          <h1 className="font-display text-5xl sm:text-6xl text-gray-800">Resources 📚</h1>
          <p className="font-body text-xl text-gray-500 mt-4 max-w-2xl mx-auto">
            Tools, guides, and materials to help your family grow in faith together — seven days a week, not just Sundays.
          </p>
        </ScrollReveal>
      </section>

      {/* Resource Sections */}
      <section className="px-4 pb-16">
        <div className="max-w-7xl mx-auto space-y-12">
          {resources.map((section, si) => (
            <ScrollReveal key={section.category} delay={si * 100}>
              <div className={`rounded-4xl border-2 ${section.color} p-8`}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{section.icon}</span>
                  <h2 className={`font-display text-3xl ${section.headerColor}`}>{section.category}</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {section.items.map((item, i) => (
                    <div key={item.title} className="bg-white rounded-3xl p-5 card-lift shadow-sm border border-gray-100">
                      <span className="text-3xl block mb-3">{item.icon}</span>
                      <h3 className="font-display text-lg text-gray-800 mb-2">{item.title}</h3>
                      <p className="font-body text-sm text-gray-500 leading-relaxed mb-4">{item.desc}</p>
                      <span className="inline-block bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-body font-700">{item.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 px-4 bg-warm">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-display text-4xl text-gray-800">Upcoming Events 📅</h2>
          </ScrollReveal>
          <div className="space-y-4">
            {upcomingEvents.map((ev, i) => (
              <ScrollReveal key={ev.title} delay={i * 80}>
                <div className="bg-white rounded-2xl px-6 py-5 flex gap-5 items-start shadow-sm border border-gray-100 card-lift">
                  <div className="bg-coral text-white rounded-2xl px-4 py-2 text-center flex-shrink-0">
                    <p className="font-display text-sm leading-tight">{ev.date}</p>
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-gray-800">{ev.title}</h3>
                    <p className="font-body text-sm text-gray-500 mt-1">{ev.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 text-center">
        <ScrollReveal>
          <div className="max-w-xl mx-auto">
            <span className="text-5xl block mb-4">💌</span>
            <h2 className="font-display text-4xl text-gray-800 mb-3">Stay in the Loop</h2>
            <p className="font-body text-gray-500 mb-8">Subscribe to our newsletter and never miss an event, resource, or announcement.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-3 rounded-full border-2 border-gray-200 font-body focus:outline-none focus:border-coral transition-colors"
              />
              <button className="px-7 py-3 bg-coral text-white rounded-full font-body font-700 shadow-md hover:scale-105 transition-transform whitespace-nowrap">
                Subscribe ✨
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}
