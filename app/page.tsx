import Button from "./components/Button";
import SectionHeading from "./components/SectionHeading";
import ScrollReveal from "./components/ScrollReveal";

/* ───────────────────────── SERVICE DATA ───────────────────────── */

const services = [
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8 fill-blue">
        <circle cx="16" cy="10" r="4" />
        <circle cx="8" cy="22" r="3" />
        <circle cx="24" cy="22" r="3" />
        <line x1="16" y1="14" x2="8" y2="19" stroke="currentColor" strokeWidth="1.5" className="stroke-blue" />
        <line x1="16" y1="14" x2="24" y2="19" stroke="currentColor" strokeWidth="1.5" className="stroke-blue" />
      </svg>
    ),
    title: "AI & Machine Learning",
    description:
      "Intelligent systems that learn, adapt, and automate. From CV builders to recommendation engines.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8 fill-none stroke-blue" strokeWidth="1.8">
        <rect x="4" y="6" width="24" height="18" rx="3" />
        <line x1="4" y1="12" x2="28" y2="12" />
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
      <svg viewBox="0 0 32 32" className="w-8 h-8 fill-none stroke-blue" strokeWidth="1.8">
        <polyline points="4,24 10,16 16,20 22,10 28,14" />
        <line x1="4" y1="28" x2="28" y2="28" />
        <line x1="4" y1="6" x2="4" y2="28" />
      </svg>
    ),
    title: "Data & Analytics",
    description:
      "Turn raw data into decisions. Custom Excel tools, automated reporting, and visual dashboards.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8 fill-none stroke-blue" strokeWidth="1.8">
        <path d="M16 4 L28 10 L28 22 L16 28 L4 22 L4 10 Z" />
        <line x1="16" y1="16" x2="28" y2="10" />
        <line x1="16" y1="16" x2="4" y2="10" />
        <line x1="16" y1="16" x2="16" y2="28" />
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
      "An AI-powered resume builder that helps job seekers create tailored, professional CVs in minutes. Smart formatting, keyword optimization, and ATS-ready output.",
    tags: ["Next.js", "Python", "OpenAI", "TypeScript"],
    colors: { bg: "bg-navy", accent: "bg-sky", dot: "bg-blue" },
  },
  {
    title: "Career Planner",
    industry: "EdTech",
    description:
      "A full-fledged career planning platform built around MBTI personality assessments. Personalized career paths, skill gap analysis, and actionable roadmaps.",
    tags: ["React", "Node.js", "PostgreSQL", "TypeScript"],
    colors: { bg: "bg-blue", accent: "bg-sky", dot: "bg-navy" },
  },
  {
    title: "Excel Solutions Suite",
    industry: "Enterprise",
    description:
      "Custom Excel automation tools for enterprise clients. Automated reporting, data validation pipelines, and dashboard generation that saved hundreds of manual hours.",
    tags: ["Python", "VBA", "Power BI", "Azure"],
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
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-20 py-32 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Text — 60 % */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            <ScrollReveal animation="animate-slide-in-left">
              <h1 className="text-5xl md:text-7xl font-bold leading-[1.08] text-navy">
                We Build{" "}
                <span className="text-blue">Tech</span>{" "}
                That Moves Business Forward
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="animate-fade-in-up" delay={200}>
              <p className="max-w-xl text-lg md:text-xl leading-relaxed text-navy/70">
                From AI-powered tools to custom software — Yaska partners with
                businesses to design, build, and ship solutions that actually
                work.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="animate-fade-in-up" delay={400}>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button variant="primary" href="/contact">
                  Start a Project
                </Button>
                <Button variant="secondary" href="/portfolio">
                  See Our Work
                </Button>
              </div>
            </ScrollReveal>
          </div>

          {/* Decorative geometric composition — 40 % */}
          <div className="lg:col-span-2 relative h-[420px] md:h-[520px] hidden md:block">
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
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-navy/40">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-navy/20" />
        </div>
      </section>

      {/* ─────────── SERVICES OVERVIEW ─────────── */}
      <section className="bg-white py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
          <ScrollReveal animation="animate-fade-in-up">
            <SectionHeading
              label="What We Do"
              heading="Solutions Engineered for Impact"
              align="center"
            />
          </ScrollReveal>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((svc, i) => (
              <ScrollReveal
                key={svc.title}
                animation="animate-fade-in-up"
                delay={i * 120}
              >
                <div className="group relative bg-cream rounded-2xl p-8 border-t-4 border-sky hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-sky/20">
                    {svc.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-navy mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-navy/65 leading-relaxed">
                    {svc.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── WHY YASKA ─────────── */}
      <section className="bg-navy text-white py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <ScrollReveal animation="animate-slide-in-left">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky mb-4">
                Why Yaska
              </p>
              <div className="mt-2 h-[3px] w-10 rounded-full bg-sky" />
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                We Don&apos;t Just Build — We Partner
              </h2>
              <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-md">
                We embed ourselves in your team, your process, and your vision.
                The result? Technology that feels like it was built in-house — because, in every way that matters, it was.
              </p>
            </div>
          </ScrollReveal>

          {/* Right — differentiators */}
          <div className="flex flex-col gap-10">
            {differentiators.map((d, i) => (
              <ScrollReveal
                key={d.num}
                animation="animate-fade-in-up"
                delay={i * 150}
              >
                <div>
                  <span className="text-4xl font-bold text-sky/80 block mb-2">
                    {d.num}
                  </span>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {d.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">{d.text}</p>
                  {i < differentiators.length - 1 && (
                    <div className="mt-10 h-px w-full bg-sky/20" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── PORTFOLIO HIGHLIGHTS ─────────── */}
      <section className="bg-cream py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
          <ScrollReveal animation="animate-fade-in-up">
            <SectionHeading
              label="Our Work"
              heading="Projects That Speak for Themselves"
              align="center"
            />
          </ScrollReveal>

          <div className="mt-20 flex flex-col gap-16">
            {projects.map((proj, i) => (
              <ScrollReveal
                key={proj.title}
                animation="animate-fade-in-up"
                delay={i * 100}
              >
                <div
                  className={`rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 bg-white shadow-sm hover:shadow-xl transition-shadow duration-300 ${
                    i % 2 !== 0 ? "lg:direction-rtl" : ""
                  }`}
                >
                  {/* Text side */}
                  <div className="p-10 md:p-14 flex flex-col justify-center lg:dir-ltr">
                    <span className="text-xs font-semibold uppercase tracking-widest text-blue mb-3">
                      {proj.industry}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-navy mb-4">
                      {proj.title}
                    </h3>
                    <p className="text-navy/65 leading-relaxed mb-6">
                      {proj.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-sky/20 text-navy"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Abstract visual side */}
                  <div
                    className={`relative min-h-[280px] lg:min-h-0 ${proj.colors.bg} overflow-hidden`}
                  >
                    {/* Geometric shapes */}
                    <div
                      className={`absolute -top-10 -right-10 w-48 h-48 rounded-full ${proj.colors.accent} opacity-40`}
                    />
                    <div
                      className={`absolute bottom-8 left-8 w-32 h-32 rounded-2xl ${proj.colors.dot} opacity-30 rotate-12`}
                    />
                    <div
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-[3px] border-white/20`}
                    />
                    <div
                      className={`absolute bottom-16 right-12 w-16 h-16 rounded-full ${proj.colors.accent} opacity-60`}
                    />
                    <div className="absolute top-12 left-1/3 w-20 h-28 rounded-xl bg-white/10 -rotate-6" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── TESTIMONIAL ─────────── */}
      <section className="bg-white py-28 md:py-36">
        <div className="mx-auto max-w-4xl px-6 md:px-12 text-center">
          <ScrollReveal animation="animate-fade-in-up">
            <div className="relative">
              {/* Oversized decorative quote marks */}
              <span
                className="absolute -top-12 left-1/2 -translate-x-[120%] text-[10rem] leading-none text-sky/20 font-serif select-none pointer-events-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <span
                className="absolute -bottom-20 left-1/2 translate-x-[20%] text-[10rem] leading-none text-sky/20 font-serif select-none pointer-events-none"
                aria-hidden="true"
              >
                &rdquo;
              </span>

              <blockquote className="relative z-10">
                <p className="text-2xl md:text-3xl italic leading-relaxed text-navy font-light">
                  &ldquo;Yaska turned our rough idea into a product our users love. Their
                  team moved fast without cutting corners.&rdquo;
                </p>
                <footer className="mt-8 text-navy/50 text-base">
                  — <span className="font-medium text-navy/70">Sarah Chen</span>,
                  Head of Product at Luminary Health
                </footer>
              </blockquote>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─────────── FINAL CTA BANNER ─────────── */}
      <section className="relative bg-blue py-28 md:py-36 overflow-hidden">
        {/* Decorative accent circles */}
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-sky/15" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-sky/10" />
        <div className="absolute top-1/2 right-[10%] w-32 h-32 rounded-full bg-sky/10 hidden lg:block" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 md:px-12 text-center">
          <ScrollReveal animation="animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              Ready to Build Something Great?
            </h2>
          </ScrollReveal>

          <ScrollReveal animation="animate-fade-in-up" delay={150}>
            <p className="mt-6 text-xl text-white/80">
              Let&apos;s talk about your next project.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="animate-fade-in-up" delay={300}>
            <div className="mt-10">
              <Button
                variant="secondary"
                href="/contact"
                className="border-white text-white hover:bg-white hover:text-blue"
              >
                Get in Touch
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
