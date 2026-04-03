import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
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
    label: "AI / ML",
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
    label: "Development",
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
    label: "Data",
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
    label: "Strategy",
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
              label="Services"
              heading="What We Build"
              align="center"
            />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-navy/50">
              End-to-end technology solutions — from strategy to deployment. We
              bring the technical firepower so you can focus on growing your
              business.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Service Details ────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.label}>
              <div
                className={cn(
                  "py-16",
                  i > 0 && "border-t border-navy/10"
                )}
              >
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-blue">
                  {service.label}
                </span>
                <h3 className="mt-4 font-heading text-2xl text-navy md:text-3xl">
                  {service.heading}
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy/50">
                  {service.description}
                </p>
                <p className="mt-6 text-sm text-navy/40">
                  {service.capabilities.join(" · ")}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Process ────────────────────────────────────────────────── */}
      <section className="bg-navy py-24">
        <div className="mx-auto max-w-5xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="Process"
              heading="How We Work"
              headingClassName="text-white"
            />
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 120}>
                <div className="border-t border-white/10 pt-8">
                  <span className="text-sm font-medium tracking-widest text-white/20">
                    {step.number}
                  </span>
                  <h4 className="mt-4 text-lg font-medium text-white">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-5xl px-6">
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
                    <AccordionTrigger className="py-5 text-base font-medium text-navy hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="pb-2 leading-relaxed text-navy/60">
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

      {/* ── CTA ────────────────────────────────────────────────────── */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl text-white">
              Have a Project in Mind?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="mt-8">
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
