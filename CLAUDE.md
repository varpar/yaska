@AGENTS.md

# currentDate
Today's date is 2026-04-03.

# Yaska — Project Instructions

## About
Yaska is a tech consulting company. We take on client projects and build tech solutions. Past work includes AI CV makers, career planners (MBTI-based), and Excel solutions. This repo is the company website — a client-facing marketing site.

## Tech Stack
- Next.js 16 (App Router) with TypeScript
- Tailwind CSS v4
- Font: Poppins via `next/font/google`
- Deployed on Vercel (assumed)

## Brand & Design System

### Color Palette
| Token             | Hex       | Usage                              |
|-------------------|-----------|-------------------------------------|
| `--cream`         | `#f8f3e9` | Primary background                  |
| `--navy`          | `#09294d` | Headings, dark sections, footer     |
| `--blue`          | `#2967a3` | CTAs, links, accent elements        |
| `--sky`           | `#76cbf4` | Highlights, secondary accents, tags |

### Typography
- **Font family:** Poppins (all weights loaded via `next/font/google`)
- Headings: Poppins Bold/Semibold, `--navy`
- Body: Poppins Regular, dark text on cream or white on navy
- Keep line heights generous (1.6–1.8 for body)

### Design Principles
- Clean, professional, modern — not flashy
- Generous whitespace; sections breathe
- Subtle animations only (fade-in on scroll, hover states)
- Mobile-first responsive design
- Accessible: contrast ratios ≥ 4.5:1, semantic HTML, alt text on images

## Coding Conventions
- Components live in `app/components/` (shared) or colocated in route folders
- Use Tailwind utility classes; avoid inline styles
- Use CSS custom properties (defined in `globals.css` via `@theme`) for brand colors
- All images go in `public/images/`
- Prefer Server Components; use `"use client"` only when needed (interactivity, hooks)
- No external UI libraries unless explicitly approved

## File Structure
```
app/
  layout.tsx          # Root layout (Poppins font, global nav/footer)
  page.tsx            # Homepage
  globals.css         # Tailwind + CSS custom properties
  components/         # Shared components (Navbar, Footer, Button, etc.)
  about/page.tsx      # About page
  services/page.tsx   # Services page
  portfolio/page.tsx  # Portfolio / case studies
  contact/page.tsx    # Contact page
public/
  images/             # Static images and icons
```

## Do NOT
- Use dark mode — the site is light-only with the cream background
- Add a blog, CMS, or database unless explicitly asked
- Install additional packages without approval
- Use placeholder "Lorem ipsum" — write realistic copy for a tech consulting firm
