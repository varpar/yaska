import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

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
    badge: "AI / ML",
    heading: "Intelligent Systems That Work",
    description:
      "We build AI-powered products that solve real problems — not science projects. From natural language processing to computer vision, from recommendation engines to automated document processing. Our AI solutions are designed for production: reliable, scalable, and explainable.",
    capabilities: [
      "CV & Resume Builders",
      "Chatbots & Virtual Assistants",
      "Recommendation Systems",
      "Document Processing",
      "Predictive Analytics",
    ],
  },
  {
    badge: "Development",
    heading: "Production-Grade Applications",
    description:
      "Modern web applications built with the frameworks and tools that matter. We specialize in React, Next.js, Node.js, and Python — building everything from customer-facing platforms to internal dashboards. Every project gets clean architecture, thorough testing, and documentation.",
    capabilities: [
      "Web Applications",
      "SaaS Platforms",
      "Admin Dashboards",
      "API Development",
      "Mobile-Responsive Design",
    ],
  },
  {
    badge: "Data",
    heading: "From Raw Data to Clear Decisions",
    description:
      "Data is only valuable when it drives action. We build custom analytics solutions, automated reporting pipelines, and Excel-based tools that transform how teams work with their data. Less time in spreadsheets, more time making decisions.",
    capabilities: [
      "Excel Automation",
      "Custom Dashboards",
      "Reporting Pipelines",
      "Data Validation",
      "Business Intelligence",
    ],
  },
  {
    badge: "Strategy",
    heading: "The Right Plan Before the First Line of Code",
    description:
      "Not every engagement starts with building. Sometimes you need a technical audit, an architecture review, or help scoping an MVP. We bring senior-level thinking to help you make confident technology decisions — whether you build with us or not.",
    capabilities: [
      "Technical Audits",
      "MVP Scoping",
      "Architecture Reviews",
      "Technology Roadmaps",
      "Vendor Evaluation",
    ],
  },
];

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We dig into your goals, constraints, and users. No assumptions.",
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
    description:
      "Agile sprints with weekly demos. You see progress in real time.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Launch, monitor, and iterate. We stick around to make sure it works.",
  },
];

const faqs = [
  {
    question: "What types of projects do you take on?",
    answer:
      "We work across AI/ML, web development, data analytics, and strategic consulting. Whether it's building a recommendation engine, shipping a SaaS product, automating Excel workflows, or scoping an MVP — if it involves technology, we can help.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "It depends on scope. An MVP can be 4-8 weeks, a full-featured platform 3-6 months. During discovery, we map out realistic timelines so there are no surprises. We also offer ongoing retainer engagements for teams that need continuous support.",
  },
  {
    question: "Do you work with startups or enterprises?",
    answer:
      "Both. We scale our approach to match the organization. Startups get lean, fast execution focused on validation. Enterprises get structured delivery with documentation, compliance considerations, and integration with existing systems.",
  },
  {
    question: "What's your tech stack?",
    answer:
      "We're framework-agnostic but commonly use React, Next.js, Python, Node.js, and PostgreSQL. For AI/ML we work with PyTorch, TensorFlow, and OpenAI APIs. We pick the right tool for the job — not the trendiest one.",
  },
  {
    question: "How do we get started?",
    answer:
      "Reach out through our contact page with a brief description of what you're looking to build. We'll schedule a free discovery call within 48 hours to understand your needs and see if we're a good fit.",
  },
];

/* ------------------------------------------------------------------ */
/*  Geometric visuals for service blocks                               */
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
            <SectionHeading
              label="Our Services"
              heading="What We Build"
              align="center"
            />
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

      {/* ── Service Detail Blocks ─────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6">
          {services.map((service, i) => {
            const reversed = i % 2 !== 0;
            return (
              <div
                key={service.badge}
                className="py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              >
                {/* Text side */}
                <ScrollReveal
                  className={cn(reversed && "lg:order-2")}
                  animation={
                    reversed
                      ? "animate-slide-in-right"
                      : "animate-slide-in-left"
                  }
                >
                  <div>
                    <Badge
                      variant="secondary"
                      className="bg-navy/5 text-navy/70 border-0 ring-1 ring-navy/10 text-xs font-medium uppercase tracking-widest rounded-full px-4 py-1"
                    >
                      {service.badge}
                    </Badge>
                    <h3 className="mt-5 text-2xl font-bold leading-tight text-navy sm:text-3xl lg:text-4xl">
                      {service.heading}
                    </h3>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-navy/70 sm:text-lg">
                      {service.description}
                    </p>
                    <div className="mt-6 space-y-0">
                      {service.capabilities.map((cap, ci) => (
                        <div key={cap}>
                          <p className="py-2.5 text-sm font-medium text-navy">
                            {cap}
                          </p>
                          {ci < service.capabilities.length - 1 && (
                            <Separator className="bg-navy/10" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                {/* Visual side */}
                <ScrollReveal
                  className={cn(reversed && "lg:order-1")}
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
      </section>

      {/* ── Our Process ───────────────────────────────────────────── */}
      <section className="bg-navy py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="How We Work"
              heading="A Process Built on Transparency"
              headingClassName="text-white"
            />
          </ScrollReveal>

          <div className="relative mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Connecting dotted line — desktop */}
            <div className="absolute top-12 left-[12.5%] right-[12.5%] hidden border-t border-dashed border-sky/40 lg:block" />

            {/* Connecting dotted line — mobile vertical */}
            <div className="absolute top-0 bottom-0 left-10 w-px border-l border-dashed border-sky/40 sm:hidden" />

            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 150}>
                <div className="relative rounded-2xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm p-8 text-center hover:bg-white/[0.07] transition-all duration-400">
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-sky/10 text-2xl font-bold text-sky mb-4">
                    {step.number}
                  </span>
                  <h4 className="text-xl font-semibold text-white">
                    {step.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-white/50">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="FAQ"
              heading="Common Questions"
              align="center"
            />
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="mx-auto mt-12 max-w-3xl">
              <Accordion>
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} className="border-navy/10">
                    <AccordionTrigger className="text-base font-semibold text-navy py-5 hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-navy/70 leading-relaxed pb-2">
                        {faq.answer}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="px-6 mb-12">
        <div className="mx-auto max-w-6xl rounded-3xl bg-blue py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Have a Project in Mind?
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/80">
                Tell us about it — we&apos;ll get back to you within 24 hours.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full border-white text-white hover:bg-white hover:text-blue bg-transparent px-8 py-3 h-auto"
                  )}
                >
                  Start a Conversation
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
