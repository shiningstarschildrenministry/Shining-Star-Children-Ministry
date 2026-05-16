# 🌟 Lighthouse Kids Ministry — Next.js Website

A warm, joyful, Christ-centered children's ministry website built with **Next.js 14** and **Tailwind CSS**.

---

## 🚀 Quick Start

```bash
# 1. Navigate into the project
cd kids-ministry

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open your browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
kids-ministry/
├── app/
│   ├── layout.tsx          # Root layout (Navbar + Footer)
│   ├── globals.css         # Tailwind base styles + custom animations
│   ├── page.tsx            # 🏠 Home page
│   ├── about/page.tsx      # ℹ️  About page
│   ├── programs/page.tsx   # 🎯 Programs page
│   ├── gallery/page.tsx    # 📸 Gallery page
│   ├── resources/page.tsx  # 📚 Resources page
│   └── contact/page.tsx    # 💌 Contact page
├── components/
│   ├── Navbar.tsx          # Responsive sticky navbar with mobile menu
│   ├── Footer.tsx          # Footer with social links & contact info
│   └── ScrollReveal.tsx    # Intersection Observer scroll animation wrapper
├── tailwind.config.js      # Custom colors, fonts, animations
├── next.config.js          # Image domains config
└── package.json
```

---

## 🎨 Design System

### Colors
| Name       | Value     | Usage                  |
|------------|-----------|------------------------|
| `coral`    | `#FF6B6B` | Primary CTA, headings  |
| `sunshine` | `#FFD166` | Accents, highlights    |
| `sky`      | `#4ECDC4` | Secondary elements     |
| `grape`    | `#A78BFA` | Little Lights program  |
| `mint`     | `#6BCB77` | Success states, checks |
| `cream`    | `#FFF9F0` | Page background        |

### Fonts (Google Fonts)
- **Display:** `Fredoka One` — playful, rounded headings
- **Body:** `Nunito` — warm, friendly body text

### Animations
- `animate-float` / `animate-float-slow` — gentle floating effect
- `animate-fade-up` — entrance animation for hero elements
- `animate-bounce-slow` — slow bounce for emphasis
- `card-lift` — hover lift effect on cards
- `ScrollReveal` component — scroll-triggered fade-up animations

---

## 📄 Pages Overview

### 🏠 Home (`/`)
- Full-screen hero with floating decorative elements
- Stats banner (kids enrolled, years, volunteers, programs)
- Feature cards (Faith-Centered, Fun, Safe, Growth-Focused)
- Programs preview grid with cover images
- Testimonials carousel
- Volunteer CTA with gradient background

### ℹ️ About (`/about`)
- Ministry origin story with side-by-side image layout
- Core values grid (6 values with icons)
- Team member cards with circular avatars

### 🎯 Programs (`/programs`)
- Alternating layout for 4 age groups (0–2, 3–5, 6–8, 9–12)
- Highlights list per program
- Sunday schedule timeline
- Registration CTA

### 📸 Gallery (`/gallery`)
- CSS Grid masonry-style photo layout
- Hover overlay with caption
- Category filter tabs (static, ready to wire up)
- Social media share CTA

### 📚 Resources (`/resources`)
- Three sections: Parents, Kids, Volunteers
- Resource cards with download type badges
- Upcoming events timeline
- Email newsletter signup

### 💌 Contact (`/contact`)
- Toggle between General Inquiry / Volunteer Inquiry
- Dynamic form fields based on inquiry type
- Contact info sidebar
- Map placeholder
- Success state with animation

---

## 🛠️ Customization

### Replace placeholder images
Search for `picsum.photos` in any page file and swap with real image paths or your CDN URLs.

### Update ministry details
- **Name/address/phone:** `components/Footer.tsx` and `app/contact/page.tsx`
- **Service times:** `app/page.tsx` hero section and `app/programs/page.tsx`
- **Team members:** `app/about/page.tsx`

### Add form submission
In `app/contact/page.tsx`, replace the `handleSubmit` function with a real API call (Formspree, EmailJS, or your backend).

### Enable real images
Update `next.config.js` to add your image domains:
```js
images: {
  domains: ['your-cdn.com', 'picsum.photos'],
}
```

---

## 📦 Dependencies

| Package    | Version | Purpose          |
|------------|---------|------------------|
| next       | 14.2.3  | React framework  |
| react      | ^18     | UI library       |
| tailwindcss| ^3.3    | Utility CSS      |
| typescript | ^5      | Type safety      |

---

## ✨ Features

- ✅ Mobile-first responsive design
- ✅ Sticky navbar with scroll detection
- ✅ Smooth scroll reveal animations
- ✅ CSS hover micro-interactions
- ✅ Floating decorative elements
- ✅ Active route highlighting
- ✅ Mobile hamburger menu with animation
- ✅ Contact form with validation + success state
- ✅ Image optimization with Next.js `<Image>`
- ✅ Google Fonts loaded via CSS @import
- ✅ TypeScript throughout

---

Built with ❤️ and faith · Lighthouse Kids Ministry
