# Priya Chauhan — Developer Portfolio

A dark, glassmorphic developer portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS (custom design tokens for the brand palette)
- Framer Motion (scroll reveals, hero motion, micro-interactions)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/
    layout.tsx      # fonts, metadata, root shell
    page.tsx         # assembles all sections
    globals.css      # design tokens, glass utility, reduced-motion rules
  components/        # one component per section + shared primitives
  data/
    content.ts       # all resume-derived copy in one place — edit here
  lib/
    utils.ts         # small shared helpers
public/
  Priya_Chauhan_Resume.pdf   # served by the "Download Resume" buttons
```

## Editing content

Everything text-based — name, bio, skills, experience, projects, achievements,
and social links — lives in `src/data/content.ts`. Update it there and every
section that references it updates automatically.

## Notes

- Fonts (Poppins / Inter / JetBrains Mono) load via `next/font/google` at build
  time, so an internet connection is required for `npm run build` / `npm run dev`
  the first time (fonts are then self-hosted from `.next`, no runtime requests
  to Google).
- The contact form is client-side only: on submit it validates the fields and
  opens the visitor's email client with the message pre-filled. Wire it up to
  a real API route or a service like Resend/Formspree if you want server-side
  delivery.
- Reduced-motion preferences are respected globally (see `globals.css`).
