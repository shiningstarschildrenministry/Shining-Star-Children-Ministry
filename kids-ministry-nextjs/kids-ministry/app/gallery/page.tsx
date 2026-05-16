import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'

const images = [
  { src: 'https://picsum.photos/seed/gallery1/600/400', alt: 'Sunday worship',        span: 'col-span-2 row-span-2' },
  { src: 'https://picsum.photos/seed/gallery2/400/300', alt: 'Arts and crafts',       span: '' },
  { src: 'https://picsum.photos/seed/gallery3/400/300', alt: 'Bible story time',      span: '' },
  { src: 'https://picsum.photos/seed/gallery4/400/300', alt: 'Children praying',      span: '' },
  { src: 'https://picsum.photos/seed/gallery5/400/300', alt: 'Outdoor games',         span: '' },
  { src: 'https://picsum.photos/seed/gallery6/600/400', alt: 'Holiday celebration',   span: 'col-span-2' },
  { src: 'https://picsum.photos/seed/gallery7/400/300', alt: 'Volunteer team',        span: '' },
  { src: 'https://picsum.photos/seed/gallery8/400/300', alt: 'Science experiment',    span: '' },
  { src: 'https://picsum.photos/seed/gallery9/400/300', alt: 'Music class',           span: '' },
  { src: 'https://picsum.photos/seed/gallery10/400/300', alt: 'Drama performance',    span: '' },
  { src: 'https://picsum.photos/seed/gallery11/400/300', alt: 'Baptism celebration',  span: '' },
  { src: 'https://picsum.photos/seed/gallery12/600/400', alt: 'Family fun day',       span: 'col-span-2' },
]

const categories = ['All', 'Worship', 'Crafts', 'Events', 'Volunteers', 'Celebrations']

export default function Gallery() {
  return (
    <div className="pt-20 bubble-bg min-h-screen">
      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <ScrollReveal>
          <h1 className="font-display text-5xl sm:text-6xl text-gray-800">Our Gallery 📸</h1>
          <p className="font-body text-xl text-gray-500 mt-4 max-w-2xl mx-auto">
            Glimpses of joy, faith, and friendship from our Lighthouse Kids community.
          </p>
        </ScrollReveal>

        {/* Filter tabs */}
        <ScrollReveal delay={150}>
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-5 py-2 rounded-full font-body font-700 text-sm transition-all ${
                  i === 0 ? 'bg-coral text-white shadow-md' : 'bg-white text-gray-600 hover:bg-sunshine/30 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Masonry Grid */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-48">
            {images.map((img, i) => (
              <ScrollReveal key={img.alt} delay={i * 60} className={img.span}>
                <div className="rounded-3xl overflow-hidden shadow-md card-lift h-full min-h-[192px] relative group">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end p-4">
                    <p className="font-body font-700 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                      {img.alt}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Share CTA */}
      <section className="py-16 px-4 bg-warm text-center">
        <ScrollReveal>
          <span className="text-5xl block mb-4">🌈</span>
          <h2 className="font-display text-3xl text-gray-800 mb-3">Share the Joy!</h2>
          <p className="font-body text-gray-500 max-w-lg mx-auto mb-6">
            Have photos from our events? Tag us on social media or send them to us — we'd love to feature your family's moments!
          </p>
          <a href="#" className="inline-block px-8 py-3 bg-sky text-white rounded-full font-body font-700 shadow-md hover:scale-105 transition-transform">
            📸 @LighthouseKids on Instagram
          </a>
        </ScrollReveal>
      </section>
    </div>
  )
}
