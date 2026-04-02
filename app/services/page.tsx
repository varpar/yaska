import type { Metadata } from "next";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import Button from "../components/Button";

export const metadata: Metadata = {
  title: "Services — Yaska",
  description:
    "End-to-end technology solutions from Yaska — AI & Machine Learning, Full-Stack Development, Data & Analytics, and Consulting & Strategy. From strategy to deployment, we bring the technical firepower.",
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const services = [
  {
    label: "AI / ML",
    heading: "Intelligent Systems That Work",
    description:
      "We build AI-powered products that solve real problems — not science projects. From natural language processing to computer vision, from recommendation engines to automated document processing. Our AI solutions are designed for production: reliable, scalable, and explainable.",
    capabilities:
      "CV & Resume Builders \u2022 Chatbots & Virtual Assistants \u2022 Recommendation Systems \u2022 Document Processing \u2022 Predictive Analytics",
  },
  {
    label: "Development",
    heading: "Production-Grade Applications",
    description:
      "Modern web applications built with the frameworks and tools that matter. We specialize in React, Next.js, Node.js, and Python — building everything from customer-facing platforms to internal dashboards. Every project gets clean architecture, thorough testing, and documentation.",
    capabilities:
      "Web Applications \u2022 SaaS Platforms \u2022 Admin Dashboards \u2022 API Development \u2022 Mobile-Responsive Design",
  },
  {
    label: "Data",
    heading: "From Raw Data to Clear Decisions",
    description:
      "Data is only valuable when it drives action. We build custom analytics solutions, automated reporting pipelines, and Excel-based tools that transform how teams work with their data. Less time in spreadsheets, more time making decisions.",
    capabilities:
      "Excel Automation \u2022 Custom Dashboards \u2022 Reporting Pipelines \u2022 Data Validation \u2022 Business Intelligence",
  },
  {
    label: "Strategy",
    heading: "The Right Plan Before the First Line of Code",
    description:
      "Not every engagement starts with building. Sometimes you need a technical audit, an architecture review, or help scoping an MVP. We bring senior-level thinking to help you make confident technology decisions — whether you build with us or not.",
    capabilities:
      "Technical Audits \u2022 MVP Scoping \u2022 Architecture Reviews \u2022 Technology Roadmaps \u2022 Vendor Evaluation",
  },
];

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We dig into your goals, constraints, and users. No assumptions.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Wireframes, prototypes, and architecture decisions — validated before we build.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Agile sprints with weekly demos. You see progress in real time.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Launch, monitor, and iterate. We stick around to make sure it works.",
  },
];

/* ------------------------------------------------------------------ */
/*  Geometric visuals for service cards                                */
/* ------------------------------------------------------------------ */

function ServiceVisual({ index }: { index: number }) {
  const compositions = [
    // AI / ML — neural-network-like dots and circles
    <>
      <div className="absolute right-6 top-6 h-28 w-28 rounded-full bg-navy/90" />
      <div className="absolute right-24 top-28 h-16 w-16 rounded-full bg-sky/80" />
      <div className="absolute right-10 bottom-12 h-20 w-36 rounded-2xl bg-blue/70" />
      <div className="absolute left-8 top-16 h-10 w-10 rounded-full bg-sky/50" />
      <div className="absolute left-16 bottom-20 h-14 w-14 rounded-full bg-navy/40" />
    </>,
    // Development — stacked rectangles like code editors
    <>
      <div className="absolute left-6 top-8 h-32 w-44 rounded-xl bg-blue/80" />
      <div className="absolute left-14 top-16 h-32 w-44 rounded-xl bg-navy/90" />
      <div className="absolute right-8 bottom-10 h-14 w-14 rounded-full bg-sky/70" />
      <div className="absolute right-6 top-10 h-8 w-20 rounded-md bg-sky/40" />
    </>,
    // Data — bar-chart-like rectangles
    <>
      <div className="absolute left-8 bottom-10 h-20 w-10 rounded-t-lg bg-navy/80" />
      <div className="absolute left-22 bottom-10 h-32 w-10 rounded-t-lg bg-blue/80" />
      <div className="absolute left-36 bottom-10 h-24 w-10 rounded-t-lg bg-sky/80" />
      <div className="absolute left-50 bottom-10 h-36 w-10 rounded-t-lg bg-navy/60" />
      <div className="absolute right-8 top-8 h-16 w-16 rounded-full bg-sky/50" />
    </>,
    // Strategy — overlapping circles like a Venn diagram
    <>
      <div className="absolute left-12 top-14 h-28 w-28 rounded-full bg-navy/70" />
      <div className="absolute left-28 top-14 h-28 w-28 rounded-full bg-blue/60" />
      <div className="absolute left-20 top-28 h-28 w-28 rounded-full bg-sky/50" />
      <div className="absolute right-8 bottom-8 h-10 w-24 rounded-full bg-navy/30" />
    </>,
  ];

  return (
    <div className="relative h-64 w-full overflow-hidden rounded-2xl bg-cream/60 lg:h-full lg:min-h-[320px]">
      {compositions[index]}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <ScrollReveal>
            <SectionHeading label="Our Services" heading="What We Build" />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy/70">
              End-to-end technology solutions — from strategy to deployment. We
              bring the technical firepower so you can focus on growing your
              business.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Service Detail Cards ──────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-32">
            {services.map((service, i) => {
              const reversed = i % 2 !== 0;
              return (
                <div
                  key={service.label}
                  className={`flex flex-col items-center gap-12 lg:flex-row ${
                    reversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Text side */}
                  <ScrollReveal
                    className="flex-1"
                    animation={
                      reversed
                        ? "animate-slide-in-right"
                        : "animate-slide-in-left"
                    }
                  >
                    <div>
                      <span className="inline-block rounded-full bg-sky/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-navy">
                        {service.label}
                      </span>
                      <h3 className="mt-5 text-2xl font-bold leading-tight text-navy sm:text-3xl lg:text-4xl">
                        {service.heading}
                      </h3>
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-navy/70 sm:text-lg">
                        {service.description}
                      </p>
                      <p className="mt-6 text-sm font-medium leading-relaxed text-blue">
                        {service.capabilities}
                      </p>
                    </div>
                  </ScrollReveal>

                  {/* Visual side */}
                  <ScrollReveal
                    className="w-full flex-1"
                    animation={
                      reversed
                        ? "animate-slide-in-left"
                        : "animate-slide-in-right"
                    }
                    delay={200}
                  >
                    <ServiceVisual index={i} />
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Our Process ───────────────────────────────────────────── */}
      <section className="bg-navy py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="How We Work"
              heading="A Process Built on Transparency"
              className="[&_h2]:text-white [&_span]:text-sky"
            />
          </ScrollReveal>

          <div className="relative mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Connecting dotted line — desktop */}
            <div
              className="absolute top-10 left-[12.5%] right-[12.5%] hidden h-px lg:block"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #76cbf4 0 6px, transparent 6px 16px)",
              }}
            />

            {/* Connecting dotted line — mobile / tablet */}
            <div
              className="absolute top-0 bottom-0 left-10 w-px sm:hidden"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(180deg, #76cbf4 0 6px, transparent 6px 16px)",
              }}
            />

            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 150}>
                <div className="relative flex flex-row items-start gap-6 sm:flex-col sm:items-center sm:text-center lg:items-center">
                  <div className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-sky/30 bg-navy">
                    <span className="text-2xl font-bold text-sky">
                      {step.number}
                    </span>
                  </div>
                  <div className="pt-1 sm:pt-0">
                    <h4 className="mt-0 text-xl font-bold text-white sm:mt-5">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-cream/70">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="bg-blue py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Have a Project in Mind?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Tell us about it — we'll get back to you within 24 hours.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="mt-8">
              <Button
                href="/contact"
                variant="secondary"
                className="border-white text-white hover:bg-white hover:text-blue"
              >
                Start a Conversation
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
