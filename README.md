# Brew & Story — Premium Coffee Shop Website

A stunning, interactive coffee shop website built with Next.js 14, Three.js, Framer Motion, and GSAP.

## Features

- **3D Hero** — Rotating coffee cup with steam particles (React Three Fiber)
- **Interactive Menu** — Filterable categories, 3D carousel, drink-of-the-day highlight
- **Gallery** — Masonry grid with lightbox and double-click heart animation
- **Testimonials** — Auto-rotating flip cards
- **Reservations** — Validated contact form (React Hook Form + Zod)
- **Premium Widgets** — Live cup counter, loyalty program, weather greeting
- **Dark Mode** — Warm dark theme with system preference detection
- **Accessibility** — Skip link, ARIA labels, reduced motion support
- **SEO** — Meta tags, Open Graph, JSON-LD structured data

## Tech Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS with custom design tokens
- Three.js + @react-three/fiber + @react-three/drei
- Framer Motion + GSAP ScrollTrigger
- Radix UI + Lucide React
- React Hook Form + Zod
- Zustand

## Quick Start

### Option 1: Batch file (Windows)

```bat
setup.bat
```

### Option 2: Manual

```bash
npm install
copy .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Environment Variables

Copy `.env.local.example` to `.env.local`:

- `NEXT_PUBLIC_GOOGLE_MAPS_KEY` — Google Maps embed
- `NEXT_PUBLIC_FORM_ENDPOINT` — Form submission endpoint
- `NEXT_PUBLIC_WEATHER_API_KEY` — Weather API (optional)

## Deploy

Deploy to [Vercel](https://vercel.com):

```bash
npx vercel
```

## Project Structure

```
src/
├── app/           # Next.js App Router pages & layout
├── components/
│   ├── animations/  # FadeIn, Stagger, Counter
│   ├── layout/      # Navigation, Footer, Logo
│   ├── sections/    # Hero, About, Menu, Gallery, etc.
│   ├── three/       # 3D scenes
│   ├── ui/          # Button, Card, Input
│   └── widgets/     # Loyalty, Live counter, Cursor
├── data/          # Menu, testimonials, gallery
├── hooks/         # Custom React hooks
├── lib/           # Utils, GSAP, validations
├── store/         # Zustand stores
└── types/         # TypeScript types
```

## Design Tokens

| Token | Value |
|-------|-------|
| Deep Espresso | `#2C1810` |
| Warm Latte | `#D4A574` |
| Cream | `#F5EDE3` |
| Golden Brown | `#8B6B4D` |
| Fresh Green | `#4A7C59` |

## License

MIT
