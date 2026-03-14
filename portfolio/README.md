# 🚀 AI Developer Portfolio

A futuristic, AI-terminal-themed developer portfolio built with **React + Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## ✨ Features

- **AI Terminal Loading Screen** — animated boot sequence with typing effect & progress bar
- **Particle Network Background** — canvas-based animated particles
- **Scroll Progress Indicator** — neon gradient top bar
- **Framer Motion Animations** — fade-up, slide-in, scale entrances on scroll
- **Glassmorphism UI** — dark futuristic theme with neon cyan/purple accents
- **Animated Skill Bars** — trigger on scroll into view
- **Project Cards** — hover lift + corner decorators + tech tags
- **Timeline Experience** — glowing dot + gradient line
- **Contact Form** — with success state feedback
- **Fully Responsive** — mobile-first design

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── LoadingScreen.jsx     # AI terminal boot animation
│   │   ├── Navbar.jsx            # Fixed nav with mobile menu
│   │   ├── Hero.jsx              # Landing hero section
│   │   ├── About.jsx             # About + stats
│   │   ├── Skills.jsx            # Skill bars by category
│   │   ├── Projects.jsx          # Animated project cards
│   │   ├── Experience.jsx        # Timeline layout
│   │   ├── Research.jsx          # Research cards
│   │   ├── Contact.jsx           # Links + contact form
│   │   ├── Footer.jsx            # Footer
│   │   ├── SectionHeader.jsx     # Reusable section heading
│   │   ├── ParticlesBackground.jsx
│   │   └── ScrollProgress.jsx
│   ├── hooks/
│   │   └── useScrollAnimation.js # IntersectionObserver hook
│   ├── utils/
│   │   └── particles.js          # Canvas particle engine
│   ├── data.js                   # ← Edit YOUR info here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🛠 Run Locally

### Prerequisites
- Node.js v18+ installed

### Steps

```bash
# 1. Navigate into the project
cd portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🎨 Personalise

All your personal data lives in **`src/data.js`** — edit it once and the whole site updates:

```js
// src/data.js
export const PERSONAL = {
  name: 'Your Name',
  firstName: 'First',
  lastName: 'Last',
  initials: 'YN',
  title: 'Your Title',
  tagline: 'Your tagline...',
  email: 'you@example.com',
  linkedin: 'https://linkedin.com/in/yourprofile',
  github: 'https://github.com/yourusername',
}
```

Update `SKILLS`, `PROJECTS`, `EXPERIENCE`, and `RESEARCH` arrays in the same file.

---

## 🏗 Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder — ready to deploy anywhere.

---

## ☁️ Deploy on Vercel

### Option A — CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Run from project root
vercel

# Follow prompts — your site will be live in ~30 seconds
```

### Option B — GitHub Integration (Recommended)

1. Push project to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**
5. Every `git push` triggers an automatic redeploy ✅

### Option C — Netlify

```bash
npm run build
# Drag & drop the dist/ folder at app.netlify.com/drop
```

---

## 🧰 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion 11 | Animations |
| Canvas API | Particle network background |
| IntersectionObserver | Scroll-triggered animations |

---

## 📄 Licence

MIT — free to use and modify for your own portfolio.
