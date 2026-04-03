import Link from "next/link";
import { buttonVariants } from "@/components/ui/button-variants";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import SectionHeading from "./components/SectionHeading";
import ScrollReveal from "./components/ScrollReveal";
import PulseCircle from "./components/PulseCircle";

/* ───────────────────────── SERVICE DATA ───────────────────────── */

const services = [
  {
    title: "AI & Machine Learning",
    description:
      "Intelligent systems that learn, adapt, and automate. From CV builders to recommendation engines.",
  },
  {
    title: "Full-Stack Development",
    description:
      "Production-grade web applications, dashboards, and platforms built to scale.",
  },
  {
    title: "Data & Analytics",
    description:
      "Turn raw data into decisions. Custom Excel tools, automated reporting, and visual dashboards.",
  },
  {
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
  },
  {
    title: "Career Planner",
    industry: "EdTech",
    description:
      "MBTI-based career planning platform with personalized paths, skill gap analysis, and actionable roadmaps.",
    tags: ["React", "Node.js", "MongoDB", "TypeScript"],
  },
  {
    title: "Excel Solutions Suite",
    industry: "Enterprise",
    description:
      "Custom Excel automation saving hundreds of manual hours. Automated reporting, data validation, dashboards.",
    tags: ["Excel VBA", "Python", "Power Query", "SharePoint"],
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
      <section className="min-h-[85vh] bg-cream flex items-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-6 py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <ScrollReveal animation="animate-fade-in-up">
              <h1 className="font-heading font-medium text-5xl md:text-6xl lg:text-[5.5rem] text-navy leading-[1.05] max-w-3xl">
                Technology That
                <br />
                Drives Results
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="animate-fade-in-up" delay={200}>
              <p className="text-lg md:text-xl text-navy/50 max-w-2xl mt-8 leading-relaxed font-light">
                Yaska is a technology consulting firm. We partner with businesses
                to design, build, and deliver software solutions that create
                measurable impact.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="animate-fade-in-up" delay={400}>
              <div className="mt-10">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "bg-navy hover:bg-navy/90 text-white rounded-lg px-12 py-5 h-auto text-sm font-medium tracking-wide uppercase"
                  )}
                >
                  Start a Conversation
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5 hidden lg:flex items-center justify-center h-[400px]">
            <PulseCircle />
          </div>
        </div>
      </section>

      <div className="border-t border-navy/10" />

      {/* ─────────── SERVICES ─────────── */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal animation="animate-fade-in-up">
            <SectionHeading
              label="Services"
              heading="What We Do"
              align="left"
            />
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0">
            {services.map((svc, i) => (
              <ScrollReveal
                key={svc.title}
                animation="animate-fade-in-up"
                delay={i * 100}
              >
                <div className="border-t border-navy/10 pt-8 pb-10">
                  <h3 className="font-heading text-xl text-navy">
                    {svc.title}
                  </h3>
                  <p className="text-navy/50 text-[15px] leading-relaxed mt-3">
                    {svc.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── WHY YASKA ─────────── */}
      <section className="bg-navy py-24 text-white">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left — 5/12 cols */}
          <div className="lg:col-span-5">
            <ScrollReveal animation="animate-fade-in-up">
              <h2 className="font-heading text-4xl text-white leading-tight">
                The Yaska Approach
              </h2>
            </ScrollReveal>
          </div>

          {/* Right — 7/12 cols */}
          <div className="lg:col-span-7 flex flex-col">
            {differentiators.map((d, i) => (
              <ScrollReveal
                key={d.num}
                animation="animate-fade-in-up"
                delay={i * 150}
              >
                <div className="py-8">
                  <span className="text-white/20 text-sm font-medium tracking-widest block mb-3">
                    {d.num}
                  </span>
                  <h3 className="font-heading text-lg font-medium text-white mb-2">
                    {d.title}
                  </h3>
                  <p className="text-white/50 text-[15px] leading-relaxed">
                    {d.text}
                  </p>
                </div>
                {i < differentiators.length - 1 && (
                  <Separator className="bg-white/10" />
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── SELECTED WORK ─────────── */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal animation="animate-fade-in-up">
            <SectionHeading
              label="Work"
              heading="Selected Projects"
              align="left"
            />
          </ScrollReveal>

          <div className="mt-16 flex flex-col">
            {projects.map((proj, i) => (
              <ScrollReveal
                key={proj.title}
                animation="animate-fade-in-up"
                delay={i * 100}
              >
                <div className="border-t border-navy/10 py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start hover:bg-navy/[0.02] transition-colors duration-300 -mx-4 px-4 rounded">
                  {/* Left: project name + industry */}
                  <div className="md:col-span-4">
                    <h3 className="font-heading text-2xl text-navy">
                      {proj.title}
                    </h3>
                    <span className="text-xs uppercase tracking-widest text-navy/40 mt-1 block">
                      {proj.industry}
                    </span>
                  </div>

                  {/* Right: description + tech */}
                  <div className="md:col-span-8">
                    <p className="text-navy/50 text-[15px] leading-relaxed">
                      {proj.description}
                    </p>
                    <p className="text-navy/40 text-xs tracking-wide mt-3">
                      {proj.tags.join(" \u00B7 ")}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── TESTIMONIAL ─────────── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal animation="animate-fade-in-up">
            <div className="border-t border-navy/10 w-16 mx-auto mb-10" />
            <blockquote>
              <p className="font-heading text-2xl md:text-3xl text-navy italic leading-snug">
                &ldquo;Yaska turned our rough idea into a product our users
                love. Their team moved fast without cutting corners.&rdquo;
              </p>
              <footer className="mt-8 text-navy/40 text-sm tracking-wide">
                — Product Lead, HR Tech Startup
              </footer>
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      {/* ─────────── FINAL CTA ─────────── */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal animation="animate-fade-in-up">
            <h2 className="font-heading text-3xl text-white">
              Let&apos;s discuss your next project.
            </h2>
          </ScrollReveal>

          <ScrollReveal animation="animate-fade-in-up" delay={150}>
            <div className="mt-10">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-2 border-white text-white bg-transparent hover:bg-white hover:text-navy rounded-lg px-12 py-5 h-auto text-sm font-medium tracking-wide uppercase"
                )}
              >
                Get in Touch
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
