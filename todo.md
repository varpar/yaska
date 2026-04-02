# Yaska Website — Build Checklist

## Phase 1: Foundation
- [ ] Update `globals.css` — add brand color tokens (`--cream`, `--navy`, `--blue`, `--sky`) to `@theme`, remove dark mode media query
- [ ] Update `app/layout.tsx` — swap Geist for Poppins, set up metadata (title, description, OG tags)
- [ ] Create `app/components/Navbar.tsx` — logo, nav links (Home, About, Services, Portfolio, Contact), mobile hamburger menu
- [ ] Create `app/components/Footer.tsx` — company info, quick links, contact email, copyright
- [ ] Create `app/components/Button.tsx` — reusable CTA button (primary/secondary variants using brand colors)
- [ ] Wire Navbar and Footer into `app/layout.tsx`

## Phase 2: Homepage (`app/page.tsx`)
- [ ] Hero section — headline ("We Build Tech Solutions That Deliver"), subtext, CTA button
- [ ] Services overview — 3–4 cards (AI Solutions, Software Development, Data & Analytics, Consulting)
- [ ] Why Yaska section — key differentiators (client-first, agile delivery, end-to-end)
- [ ] Portfolio highlight — 2–3 featured case studies (AI CV Maker, Career Planner, Excel Solutions)
- [ ] Testimonials / social proof section
- [ ] CTA banner — "Ready to build something great? Let's talk."

## Phase 3: About Page (`app/about/page.tsx`)
- [ ] Company story section — who we are, mission, values
- [ ] What we do — brief overview of capabilities
- [ ] Team section (placeholder for team members or keep it company-focused)

## Phase 4: Services Page (`app/services/page.tsx`)
- [ ] Service cards with descriptions:
  - AI & Machine Learning (CV makers, chatbots, recommendation systems)
  - Full-Stack Development (web apps, dashboards, SaaS)
  - Data & Analytics (Excel automation, reporting, dashboards)
  - Consulting & Strategy (tech audits, roadmaps, MVP scoping)
- [ ] Process section — how we work (Discovery → Design → Develop → Deliver)
- [ ] CTA at bottom

## Phase 5: Portfolio Page (`app/portfolio/page.tsx`)
- [ ] Case study cards with:
  - Project name, client industry, tech used, brief description
  - AI CV Maker — AI-powered resume builder
  - Career Planner — MBTI-based career planning platform
  - Excel Solutions — custom automation and reporting tools
- [ ] Filter or category tags (optional)

## Phase 6: Contact Page (`app/contact/page.tsx`)
- [ ] Contact form (name, email, project type dropdown, message)
- [ ] Contact info sidebar (email, location, social links)
- [ ] Form validation (client-side)

## Phase 7: Polish & Ship
- [ ] Add scroll animations (fade-in on viewport entry)
- [ ] Responsive testing — mobile, tablet, desktop
- [ ] SEO metadata on all pages (title, description, OG image)
- [ ] Favicon and OG image in `public/`
- [ ] Accessibility audit (keyboard nav, contrast, alt text)
- [ ] Performance check (Lighthouse)
- [ ] Final content review — realistic copy, no placeholders
