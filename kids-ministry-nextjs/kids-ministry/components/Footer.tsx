import Link from 'next/link'

const socialLinks = [
  { label: 'Facebook',  href: '#', icon: '📘' },
  { label: 'Instagram', href: '#', icon: '📸' },
  { label: 'YouTube',   href: '#', icon: '▶️' },
  { label: 'TikTok',    href: '#', icon: '🎵' },
]

const footerLinks = [
  { label: 'Home',      href: '/' },
  { label: 'About',     href: '/about' },
  { label: 'Programs',  href: '/programs' },
  { label: 'Gallery',   href: '/gallery' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact',   href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Wave top */}
      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path fill="#FFF9F0" d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌟</span>
              <div>
                <p className="font-display text-xl text-coral">Lighthouse</p>
                <p className="font-display text-sm text-sky">Kids Ministry</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-body">
              Every child is a treasure. We're here to help them discover their God-given purpose, one joyful Sunday at a time.
            </p>
            <div className="flex gap-3 mt-5">
              {socialLinks.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-coral transition-colors flex items-center justify-center text-lg"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg text-sunshine mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-400 hover:text-white font-body text-sm transition-colors">
                    → {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-display text-lg text-sunshine mb-4">Find Us</h3>
            <ul className="space-y-3 text-gray-400 font-body text-sm">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>123 Grace Avenue, Sunshine Valley, CA 90210</span>
              </li>
              <li className="flex items-start gap-2">
                <span>📞</span>
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✉️</span>
                <span>kids@lighthousechurch.org</span>
              </li>
              <li className="flex items-start gap-2">
                <span>🕐</span>
                <span>Sundays: 9:00 AM & 11:00 AM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-500 text-xs font-body">
          <p>© {new Date().getFullYear()} Lighthouse Kids Ministry · Built with ❤️ and faith</p>
        </div>
      </div>
    </footer>
  )
}
