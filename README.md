# Immanuel – Cinematic 3D Portfolio

Cinematic, performance-focused portfolio built with React, Vite, Tailwind CSS, Framer Motion, Lenis, and React Three Fiber. The site showcases photography, multimedia direction, and case studies with premium motion, parallax depth, and a lightweight design system.

## 1. Tech Stack

- **Framework:** React 19 + Vite + TypeScript
- **Styling:** Tailwind CSS with custom tokens (charcoal/gold palette, serif/sans typography)
- **Animation:** Framer Motion (page + element transitions), custom hooks (magnetic cursor, parallax tilt), Lenis smooth scrolling
- **3D:** React Three Fiber scene with instanced particles and distorted hero plane, automatic fallback for reduced motion
- **Routing:** React Router v6 with animated route transitions
- **Icons:** Lucide React

## 2. Getting Started

```bash
npm install
npm run dev   # http://localhost:5173
```

Additional scripts:

- `npm run build` – type-check via `tsc` then build production bundle (outputs to `dist/`)
- `npm run preview` – serve the production build locally

> **Note:** If the build fails locally due to `ENOSPC` (no space left on device), clear temporary build artifacts or increase the system watch limit before re-running `npm run build`.

## 3. Project Structure

```
src/
  components/
    interactive/      # Magnetic cursor + cursor halo
    layout/           # Navbar, footer, layout wrappers
    sections/         # Page-specific sections (home, work, services, etc.)
    shared/           # Section heading, meta, count-up helpers
    three/            # R3F hero scene + canvas
    ui/               # Button + ButtonLink primitives
  content/            # Structured content data (brand, services, testimonials, cases)
  hooks/              # Lenis, parallax tilt, scroll direction, scroll lock
  lib/                # Utility helpers (class merging, easing constants)
  pages/              # Route components
  providers/          # Smooth scroll provider (Lenis)
  index.css           # Tailwind layers + base tokens
```

Content is centralized under `src/content/`. Update these files to change copy, social proof metrics, project galleries, or services without touching component code.

## 4. Tailwind & Styling Notes

- Design tokens are defined in `tailwind.config.js` (charcoal background, ivory text, gold accent).
- Typography pulls Playfair Display (display) and Inter (sans) via Google Fonts, configured in `index.html`.
- Utility classes manage spacing rhythm (`max-w-content`, `rounded-[3rem]`, `shadow-cinematic`), ensuring consistent premium aesthetic.

## 5. Animation & Interaction

- **Smooth scrolling:** `SmoothScrollProvider` wraps the app with Lenis; respects `prefers-reduced-motion`.
- **Magnetic cursor:** `useMagnetic` provides hover depth and CTA magnetism (cursor enhancements degrade gracefully).
- **Parallax tilt:** `useParallaxTilt` adds subtle 3D hover to gallery/media cards.
- **Count-up metrics:** IntersectionObserver-driven, with locale-aware formatting.
- **Hero 3D scene:** React Three Fiber canvas with procedural texture + particles, falling back to CSS gradient when motion is reduced.

## 6. Contact & Forms

The contact form (`ContactForm.tsx`) performs client-side validation and simulates submission with a stubbed async handler. Replace the fetch stub with EmailJS or a serverless endpoint for production. Success state triggers a micro-confetti burst and auto-resets.

## 7. Deployment (Vercel)

`vercel.json` is included with a SPA-friendly rewrite:

```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": { "name": "vite" },
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

Deploy on Vercel:

1. Install Vercel CLI (`npm i -g vercel`).
2. `vercel` – follow prompts to link/create project.
3. `vercel --prod` for production deploys.

Update `public/sitemap.xml` and `public/robots.txt` with the real domain before go-live.

## 8. Content Editing Quick Reference

- Hero copy, brand roles, CTAs: `src/content/brand.ts`
- Services & deliverables: `src/content/services.ts`
- Photography data: `src/content/photography.ts` (categories, metadata)
- Direction panels: `src/content/direction.ts`
- Testimonials: `src/content/testimonials.ts`
- Case studies: `src/content/case-studies.ts`
- About/bio/process: `src/content/about.ts`

Each content module exports typed structures, making it simple to adjust or extend while retaining TypeScript safety.

## 9. Accessibility & Performance

- Meets AA contrast with charcoal + ivory palette.
- Keyboard-friendly navigation (skip link, focus rings, lightbox keyboard shortcuts).
- Respects `prefers-reduced-motion` by disabling Lenis, parallax tilt, and the 3D canvas.
- Lazy rendering for heavier sections, and all imagery loads from optimized SVG placeholders.

---

Crafted for cinematic storytelling with intentional interactions. Update the content, adjust styling tokens as needed, and ship to Vercel for production. Enjoy building!
