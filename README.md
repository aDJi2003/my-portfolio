# 🎭 Adji Dharmawan Indrianto — Personal Portfolio

> *"The Phantom Thieves will steal your heart."*

A Persona 5-themed personal portfolio website built for **Adji Dharmawan Indrianto**, an AI Engineer specializing in Generative AI, Computer Vision, and predictive modeling.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0055?style=flat-square&logo=framer)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=flat-square&logo=vercel)

---

## ✨ Features

- **Persona 5-themed UI** — Red/black aesthetic with clip-path trapezoids, halftone patterns, diagonal stripes, and P5-style animations
- **Animated Custom Cursor** — 30-frame animated dagger cursor extracted from a `.ani` file, rendered via sprite sheet
- **Morgana Chatbot** — Interactive AI chatbot powered by Claude API, styled as Morgana the navigator from Persona 5
- **BGM Music Player** — Persona 5-inspired music player with equalizer animation, progress bar, and volume control
- **Loading Screen** — P5-style intro animation with eye mask reveal
- **Sound Effects** — Web Audio API synthesized UI sounds (hover, click, open, close, rip, type, send, receive)
- **Section Dividers** — Animated eye and monster reveal dividers with paper-rip sound effect
- **Certificate Modal** — Clickable certification cards with full-screen image preview
- **Award Modal** — Clickable battle result cards with image popup
- **Responsive Design** — Mobile-friendly with animated hamburger menu
- **Accessible by default** — respects `prefers-reduced-motion`, keyboard-navigable modals, labelled controls, skip link
- **Generated OG image** — `app/opengraph-image.tsx` renders the link preview at build time, no asset to maintain

---

## 🗂️ Project Structure

```
app/
├── components/
│   ├── effects/          # Dividers & visual effects
│   │   ├── AllOutAttackDivider.tsx
│   │   ├── AnimatedSlashes.tsx
│   │   ├── EyeRevealDivider.tsx
│   │   ├── EyeRevealDividerFlip.tsx
│   │   ├── MonsterRevealDivider.tsx
│   │   └── StatCounter.tsx
│   ├── layout/           # Navbar, section headers, icons
│   │   ├── Navbar.tsx
│   │   ├── SectionHeader.tsx
│   │   └── ValueIcon.tsx
│   ├── sections/         # Page sections
│   │   ├── AboutSection.tsx
│   │   ├── AwardsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── JourneySection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── PublicationsSection.tsx
│   │   ├── StatsSection.tsx
│   │   └── ValueSection.tsx
│   ├── svg/              # Inline SVG components
│   │   ├── P5EyeMask.tsx
│   │   ├── P5Star.tsx
│   │   ├── PhantomMask.tsx
│   │   ├── RedSlash.tsx
│   │   └── TarotPattern.tsx
│   └── ui/               # Interactive UI components
│       ├── CustomCursor.tsx
│       ├── LoadingScreen.tsx
│       ├── MorganaMascot.tsx
│       └── MusicPlayer.tsx
├── data/
│   ├── portfolio.ts      # All content data (projects, skills, journey, etc.)
│   └── morgana-prompt.ts # Chatbot system prompt, generated from portfolio.ts
├── hooks/
│   ├── useHoverSound.ts  # Per-element hover sound helper
│   └── useP5Sound.ts     # Web Audio API sound effects
├── api/
│   └── chat/
│       └── route.ts      # Claude API proxy route
├── globals.css
├── layout.tsx            # Metadata + JSON-LD Person schema
├── opengraph-image.tsx   # Generated social preview
├── robots.ts
├── sitemap.ts
├── not-found.tsx
├── error.tsx
└── page.tsx              # Main page — composes all sections

scripts/
├── optimize-images.mjs   # Re-encode public/ images to WebP (npm run optimize:images)
└── check-assets.mjs      # Fails while the placeholder CV is still in place

public/
├── audio/                # Background music
├── characters/           # Character art (Joker, Morgana, Makoto, Haru, etc.)
├── cursor/               # Animated cursor sprite sheet
├── decorations/          # Decorative assets (cityscape, title cards, etc.)
├── dividers/             # Section divider images
├── awards/               # Award photos
├── certs/                # Certificate images
├── logos/                # Issuer logos
├── cv/                   # Downloadable CV (see checklist below)
└── projects/             # Project screenshots
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Anthropic API key (for Morgana chatbot)

### Installation

```bash
# Clone the repository
git clone https://github.com/aDJi2003/my-portfolio.git
cd my-portfolio

# Install dependencies
npm install
```

### Environment Setup

Create a `.env.local` file in the root directory:

```env
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxx
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 🔑 Key Technologies

| Technology | Purpose |
|---|---|
| **Next.js 16** | React framework with App Router |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **Claude API** | Morgana AI chatbot — `@anthropic-ai/sdk`, model `claude-haiku-4-5`, streamed |
| **Web Audio API** | Synthesized sound effects |
| **Lucide React** | Icon library |

---

## 🤖 Morgana Chatbot

The chatbot runs on **Claude Haiku 4.5** through the official `@anthropic-ai/sdk`, in character as Morgana from Persona 5.

Everything it knows is generated from `app/data/portfolio.ts` by
`buildMorganaSystemPrompt()` (`app/data/morgana-prompt.ts`) — edit the data file
and the site and the chatbot stay in sync. Never hardcode facts in the prompt.

The route (`app/api/chat/route.ts`) is a public endpoint that spends real API
credit, so it:

- throttles per IP (8/min, 40/hour, best effort — swap in Vercel KV for real traffic)
- validates the request shape and caps history at 20 messages / 1000 chars each
- caches the system prompt prefix (`cache_control: ephemeral`)
- streams the reply token by token
- never forwards the upstream error payload to the browser

The API key stays server-side and is never exposed to the client.

---

## 🎵 BGM

Place your background music file at:

```
public/audio/bgm.mp3
```

Music plays automatically after the first user interaction (browser autoplay policy). The player supports play/pause, seek, and volume control.

---

## ✅ Before deploying

```bash
npm run check:assets   # fails while public/cv/*.pdf is still the placeholder
npm run lint
npm run build
```

- [ ] Replace `public/cv/cv-adji-dharmawan-indrianto.pdf` with the real CV
      (same filename — no code change needed). To hide the Download CV buttons
      entirely, set `personalInfo.cvUrl` to `""`.
- [ ] Add `verifyUrl` to entries in `certifications` when a public credential
      link exists; without it the card simply shows the certificate image.

## 🖼️ Images

Everything under `public/` is WebP, generated by:

```bash
npm run optimize:images
```

Drop a new PNG/JPG into the relevant folder, run the script, reference the
`.webp`, then delete the original. Keep the source images out of git once the
WebP is verified — the originals used to account for ~63 MB of this repo.

## 📝 Updating Content

All portfolio content is centralized in a single file:

```
app/data/portfolio.ts
```

Update `personalInfo`, `projects`, `skills`, `journey`, `awards`, `certifications`, and `publications` to customize the portfolio.

---

## 🌐 Deployment

This portfolio is deployed on **Vercel**. Every push to the `main` branch triggers an automatic deployment.

To deploy manually:

```bash
npx vercel --prod
```

---

## 📄 License

This project is for personal portfolio use. All Persona 5 character artwork belongs to their respective owners (Atlus/Sega). The design is fan-inspired and not affiliated with Atlus or Sega.

---

<div align="center">
  <p>Built with 🎭 by <strong>Adji Dharmawan Indrianto</strong></p>
  <p>
    <a href="https://github.com/aDJi2003">GitHub</a> ·
    <a href="https://linkedin.com/in/adji-dharmawan-indrianto">LinkedIn</a> ·
    <a href="mailto:adjidharmawan87@gmail.com">Email</a>
  </p>
</div>