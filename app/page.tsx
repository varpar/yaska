import Link from "next/link";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import SectionHeading from "./components/SectionHeading";
import ScrollReveal from "./components/ScrollReveal";

/* ───────────────────────── SERVICE DATA ───────────────────────── */

const services = [
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
        <circle cx="16" cy="10" r="4" className="fill-blue" />
        <circle cx="8" cy="22" r="3" className="fill-blue" />
        <circle cx="24" cy="22" r="3" className="fill-blue" />
        <line x1="16" y1="14" x2="8" y2="19" strokeWidth="1.5" className="stroke-blue" />
        <line x1="16" y1="14" x2="24" y2="19" strokeWidth="1.5" className="stroke-blue" />
      </svg>
    ),
    title: "AI & Machine Learning",
    description:
      "Intelligent systems that learn, adapt, and automate. From CV builders to recommendation engines.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" strokeWidth="1.8">
        <rect x="4" y="6" width="24" height="18" rx="3" className="stroke-blue" />
        <line x1="4" y1="12" x2="28" y2="12" className="stroke-blue" />
        <circle cx="9" cy="9" r="1" className="fill-blue" />
        <circle cx="13" cy="9" r="1" className="fill-blue" />
      </svg>
    ),
    title: "Full-Stack Development",
    description:
      "Production-grade web applications, dashboards, and platforms built to scale.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" strokeWidth="1.8">
        <polyline points="4,24 10,16 16,20 22,10 28,14" className="stroke-blue" />
        <line x1="4" y1="28" x2="28" y2="28" className="stroke-blue" />
        <line x1="4" y1="6" x2="4" y2="28" className="stroke-blue" />
      </svg>
    ),
    title: "Data & Analytics",
    description:
      "Turn raw data into decisions. Custom Excel tools, automated reporting, and visual dashboards.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" strokeWidth="1.8">
        <path d="M16 4 L28 10 L28 22 L16 28 L4 22 L4 10 Z" className="stroke-blue" />
        <line x1="16" y1="16" x2="28" y2="10" className="stroke-blue" />
        <line x1="16" y1="16" x2="4" y2="10" className="stroke-blue" />
        <line x1="16" y1="16" x2="16" y2="28" className="stroke-blue" />
      </svg>
    ),
    title: "Consulting & Strategy",
    description:
      "Tech audits, MVP scoping, and roadmaps that align technology with business goals.",
  },
];

/* ──────────────────────── PORTFOLIO DATA ──────────────────────── */

const projects = [
  {
    title: "AI CV Maker",
    industry: "HR Tech",
    description:
      "AI-powered resume builder with smart formatting, keyword optimization, and ATS-ready output.",
    tags: ["Next.js", "Python", "OpenAI", "PostgreSQL"],
    colors: { bg: "bg-navy", accent: "bg-sky", dot: "bg-blue" },
  },
  {
    title: "Career Planner",
    industry: "EdTech",
    description:
      "MBTI-based career planning platform with personalized paths, skill gap analysis, and actionable roadmaps.",
    tags: ["React", "Node.js", "MongoDB", "TypeScript"],
    colors: { bg: "bg-blue", accent: "bg-sky", dot: "bg-navy" },
  },
  {
    title: "Excel Solutions Suite",
    industry: "Enterprise",
    description:
      "Custom Excel automation saving hundreds of manual hours. Automated reporting, data validation, dashboards.",
    tags: ["Excel VBA", "Python", "Power Query", "SharePoint"],
    colors: { bg: "bg-sky", accent: "bg-navy", dot: "bg-blue" },
  },
];

/* ──────────────────────── DIFFERENTIATORS ──────────────────────── */

const differentiators = [
  {
    num: "01",
    title: "Client-First Thinking",
    text: "Your goals shape every decision. We listen before we code.",
  },
  {
    num: "02",
    title: "Agile Delivery",
    text: "Iterative, transparent, and on time. You see progress every week.",
  },
  {
    num: "03",
    title: "End-to-End Ownership",
    text: "From first call to final deployment — and beyond. We stick around.",
  },
];

/* ═══════════════════════════ PAGE ═══════════════════════════════ */

export default function Home() {
  return (
    <>
      {/* ─────────────── HERO ─────────────── */}
      <section className="relative min-h-screen bg-cream flex items-center overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-6 py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text — 7/12 cols */}
          <div className="lg:col-span-7 flex flex-col">
            <ScrollReveal animation="animate-slide-in-left">
              <h1 className="text-5xl lg:text-7xl font-bold text-navy tracking-tight leading-[1.1]">
                We Build{" "}
                <span className="text-blue">Tech</span>{" "}
                That Moves Business Forward
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="animate-fade-in-up" delay={200}>
              <p className="max-w-xl text-lg text-muted-foreground mt-6 leading-relaxed">
                From AI-powered tools to custom software — Yaska partners with
                businesses to design, build, and ship solutions that actually
                work.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="animate-fade-in-up" delay={400}>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "bg-blue hover:bg-navy text-white rounded-full px-8 py-6 text-base font-semibold"
                  )}
                >
                  Start a Project
                </Link>
                <Link
                  href="/portfolio"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-navy text-navy hover:bg-navy hover:text-white rounded-full px-8 py-6 text-base font-semibold"
                  )}
                >
                  See Our Work
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Decorative geometric composition — 5/12 cols */}
          <div className="lg:col-span-5 relative h-[420px] md:h-[520px] hidden lg:block">
            <ScrollReveal animation="animate-fade-in" delay={300}>
              <div className="relative w-full h-[420px] md:h-[520px]">
                {/* Large navy circle */}
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-navy" />
                {/* Blue rectangle */}
                <div className="absolute top-24 right-20 w-48 h-56 rounded-3xl bg-blue rotate-6" />
                {/* Sky circle */}
                <div className="absolute bottom-12 right-4 w-52 h-52 rounded-full bg-sky/60" />
                {/* Small navy square */}
                <div className="absolute bottom-32 left-4 w-28 h-28 rounded-2xl bg-navy/80 -rotate-12" />
                {/* Tiny accent circle */}
                <div className="absolute top-16 left-8 w-16 h-16 rounded-full bg-sky" />
                {/* Outlined circle */}
                <div className="absolute bottom-0 left-16 w-36 h-36 rounded-full border-[3px] border-blue/30" />
                {/* Additional border-only rectangle */}
                <div className="absolute top-40 left-0 w-24 h-32 rounded-2xl border-2 border-sky/40 rotate-6" />
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Scroll indicator — animated bouncing chevron */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-navy/40 animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="stroke-navy/40"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="4,7 10,13 16,7" />
          </svg>
        </div>
      </section>

      {/* ─────────── SERVICES OVERVIEW ─────────── */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal animation="animate-fade-in-up">
            <SectionHeading
              label="What We Do"
              heading="Solutions Engineered for Impact"
              align="center"
            />
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <ScrollReveal
                key={svc.title}
                animation="animate-fade-in-up"
                delay={i * 120}
              >
                <Card className="group border-0 ring-0 bg-white shadow-[0_1px_3px_rgba(9,41,77,0.06)] hover:shadow-[0_20px_60px_rgba(9,41,77,0.12)] hover:-translate-y-2 transition-all duration-500 rounded-2xl overflow-hidden">
                  <div className="h-1 bg-gradient-to-r from-blue via-sky to-blue/40 w-0 group-hover:w-full transition-all duration-500" />
                  <CardHeader className="pt-8 pb-2 px-8">
                    <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-navy/5 to-sky/10 ring-1 ring-navy/5">
                      {svc.icon}
                    </div>
                    <CardTitle className="font-semibold text-xl text-navy tracking-tight">
                      {svc.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-8 pb-8">
                    <p className="text-navy/60 leading-relaxed text-[15px]">
                      {svc.description}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── WHY YASKA ─────────── */}
      <section className="bg-navy py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left — 5/12 cols */}
          <div className="lg:col-span-5">
            <ScrollReveal animation="animate-slide-in-left">
              <SectionHeading
                label="Why Yaska"
                heading="We Don't Just Build — We Partner"
                align="left"
                headingClassName="text-white"
              />
              <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-md">
                We embed ourselves in your team, your process, and your vision.
                The result? Technology that feels like it was built in-house.
              </p>
            </ScrollReveal>
          </div>

          {/* Right — 7/12 cols */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {differentiators.map((d, i) => (
              <ScrollReveal
                key={d.num}
                animation="animate-fade-in-up"
                delay={i * 150}
              >
                <div>
                  <span className="text-5xl font-bold text-sky/30 block mb-2">
                    {d.num}
                  </span>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {d.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">{d.text}</p>
                </div>
                {i < differentiators.length - 1 && (
                  <Separator className="mt-8 bg-sky/20" />
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── PORTFOLIO HIGHLIGHTS ─────────── */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal animation="animate-fade-in-up">
            <SectionHeading
              label="Our Work"
              heading="Projects That Speak for Themselves"
              align="center"
            />
          </ScrollReveal>

          <div className="mt-16 flex flex-col gap-8">
            {projects.map((proj, i) => (
              <ScrollReveal
                key={proj.title}
                animation="animate-fade-in-up"
                delay={i * 100}
              >
                <Card className="group border-0 ring-0 bg-white shadow-[0_2px_8px_rgba(9,41,77,0.06)] hover:shadow-[0_25px_70px_rgba(9,41,77,0.1)] transition-all duration-500 rounded-3xl overflow-hidden p-0">
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Text side */}
                    <div className="p-10 md:p-14 flex flex-col justify-center">
                      <Badge
                        variant="secondary"
                        className="w-fit bg-navy/5 text-navy/70 border-0 ring-1 ring-navy/10 text-xs font-medium uppercase tracking-widest mb-5 rounded-full px-4 py-1"
                      >
                        {proj.industry}
                      </Badge>
                      <CardTitle className="text-2xl md:text-3xl font-bold text-navy tracking-tight mb-4">
                        {proj.title}
                      </CardTitle>
                      <p className="text-navy/55 leading-relaxed mb-8 text-[15px]">
                        {proj.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {proj.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-navy/60 border-navy/10 bg-cream/50 rounded-full px-3 py-0.5 text-xs font-normal"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Abstract geometric visual side */}
                    <div
                      className={`relative min-h-[280px] lg:min-h-0 ${proj.colors.bg} overflow-hidden`}
                    >
                      <div
                        className={`absolute -top-10 -right-10 w-48 h-48 rounded-full ${proj.colors.accent} opacity-40`}
                      />
                      <div
                        className={`absolute bottom-8 left-8 w-32 h-32 rounded-2xl ${proj.colors.dot} opacity-30 rotate-12`}
                      />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-[3px] border-white/20" />
                      <div
                        className={`absolute bottom-16 right-12 w-16 h-16 rounded-full ${proj.colors.accent} opacity-60`}
                      />
                      <div className="absolute top-12 left-1/3 w-20 h-28 rounded-xl bg-white/10 -rotate-6" />
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── TESTIMONIAL ─────────── */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal animation="animate-fade-in-up">
            <div className="relative">
              {/* Oversized decorative quote marks */}
              <span
                className="absolute -top-12 left-1/2 -translate-x-[120%] text-8xl leading-none text-sky/20 font-serif select-none pointer-events-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <span
                className="absolute -bottom-16 left-1/2 translate-x-[20%] text-8xl leading-none text-sky/20 font-serif select-none pointer-events-none"
                aria-hidden="true"
              >
                &rdquo;
              </span>

              <blockquote className="relative z-10">
                <p className="text-2xl italic text-navy leading-relaxed font-light">
                  &ldquo;Yaska turned our rough idea into a product our users
                  love. Their team moved fast without cutting corners.&rdquo;
                </p>
                <Separator className="mx-auto w-16 mt-8 bg-sky/40" />
                <footer className="mt-6 text-muted-foreground text-base">
                  — Product Lead, HR Tech Startup
                </footer>
              </blockquote>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─────────── FINAL CTA BANNER ─────────── */}
      <section className="px-6 mb-12">
        <div className="relative bg-blue py-20 rounded-3xl overflow-hidden">
          {/* Subtle sky circles at edges */}
          <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-sky/20" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-sky/20" />
          <div className="absolute top-1/2 right-[8%] w-28 h-28 rounded-full bg-sky/10 hidden lg:block" />

          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
            <ScrollReveal animation="animate-fade-in-up">
              <h2 className="text-4xl font-bold text-white">
                Ready to Build Something Great?
              </h2>
            </ScrollReveal>

            <ScrollReveal animation="animate-fade-in-up" delay={150}>
              <p className="text-white/80 mt-4 text-lg">
                Let&apos;s talk about your next project.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="animate-fade-in-up" delay={300}>
              <div className="mt-10">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-white text-white hover:bg-white hover:text-blue rounded-full px-8 py-6 text-base font-semibold"
                  )}
                >
                  Get in Touch
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
