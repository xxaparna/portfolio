# Portfolio — React

A minimalist, editorial portfolio built with React. No UI libraries, no CSS frameworks — pure craft.

## Tech Stack
- React 18
- CSS Modules (plain .css per component)
- Vanilla JS hooks (no external animation libs)
- Google Fonts (Cormorant Garamond + Instrument Sans + DM Mono)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start

# 3. Build for production
npm run build
```

## Personalising the Site

**All content lives in one file:**
```
src/data/portfolio.js
```

Open it and replace every value — your name, projects, achievements, blog posts, links. The rest of the site updates automatically.

Search for `// REPLACE` comments throughout the file — those mark every field you need to fill in.

## Wiring the Contact Form

The form currently shows a success message client-side only. To make it actually send emails:

**Option A — Formspree (free, easiest):**
1. Sign up at https://formspree.io
2. Create a form and copy your endpoint ID
3. In `Contact.jsx`, replace the comment with:
```js
await fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
});
```

**Option B — EmailJS (free, no backend):**
1. Sign up at https://emailjs.com
2. Follow their React quickstart
3. Replace the comment in `Contact.jsx`

## Adding Your Photo

In `About.jsx`, replace the placeholder div with:
```jsx
<img
  src="/your-photo.jpg"
  alt="Your Name"
  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
/>
```
Place `your-photo.jpg` in the `public/` folder.

## Deploying (Free)

**Vercel (recommended):**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# Drag the /build folder to netlify.com/drop
```

**GitHub Pages:**
1. Add `"homepage": "https://yourusername.github.io/portfolio"` to package.json
2. `npm install --save-dev gh-pages`
3. Add to scripts: `"deploy": "gh-pages -d build"`
4. `npm run build && npm run deploy`

## Project Structure

```
src/
├── data/
│   └── portfolio.js        ← EDIT THIS to update all content
├── hooks/
│   ├── useScrollReveal.js  ← IntersectionObserver reveal
│   └── useTypewriter.js    ← Typewriter effect
├── components/
│   ├── Cursor.jsx          ← Magnetic trailing cursor
│   ├── Navbar.jsx          ← Sticky shrinking nav
│   ├── Hero.jsx            ← Full-screen intro
│   ├── About.jsx           ← Bio + photo + skills cloud
│   ├── Projects.jsx        ← 3D tilt project cards
│   ├── Achievements.jsx    ← Hover-reveal timeline list
│   ├── Skills.jsx          ← Categorised skill groups
│   ├── Blog.jsx            ← Article cards
│   ├── Contact.jsx         ← Dark contact form
│   └── Footer.jsx
├── App.jsx
├── index.css               ← Global tokens + base styles
└── index.js
```
