import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About — Yaska",
  description:
    "Yaska is a technology consulting firm that partners with organisations to design, build, and deliver software solutions with lasting impact.",
};

const values = [
  {
    number: "01",
    title: "Clarity Over Complexity",
    description:
      "We distil problems to their essence and deliver solutions that are precise, intelligible, and maintainable. No unnecessary abstraction, no accidental complexity.",
  },
  {
    number: "02",
    title: "Ownership Mentality",
    description:
      "Every engagement is treated with the rigour we would apply to our own business. We accept accountability for outcomes, not merely outputs.",
  },
  {
    number: "03",
    title: "Relentless Improvement",
    description:
      "Technology does not stand still, and neither do we. Continuous learning and disciplined iteration are embedded in everything we do.",
  },
];

const capabilities = [
  {
    title: "Technical Depth",
    description:
      "Full-stack engineering, AI/ML systems, data pipelines, and cloud infrastructure — architected for scale and longevity.",
  },
  {
    title: "Design Thinking",
    description:
      "User research, rapid prototyping, and interface design grounded in evidence rather than assumption.",
  },
  {
    title: "Strategic Perspective",
    description:
      "We go beyond implementation. We help you determine what to build, when to build it, and why it matters.",
  },
  {
    title: "Reliable Delivery",
    description:
      "Disciplined sprints, transparent timelines, and regular demonstrations. Predictability is not optional.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="About"
              heading="Technology With Purpose"
              align="center"
            />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-lg font-light text-navy/50">
              Yaska is a technology consulting firm that partners with
              organisations to design, build, and deliver software solutions.
              We believe meaningful technology begins with a deep understanding
              of the problem — not a rush to write code.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="border-t border-navy/10 pt-16">
            <ScrollReveal>
              <SectionHeading
                label="Our Story"
                heading="How We Got Here"
                align="left"
              />
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="mt-8 text-base leading-relaxed text-navy/60">
                Yaska was founded on a straightforward conviction: every
                organisation deserves access to thoughtful, well-engineered
                technology. We began as a small group of engineers and designers
                who had grown frustrated watching businesses contend with
                ill-fitting tools and overpriced agencies. We set out to build a
                consultancy that measures success by client outcomes — not
                billable hours.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="mt-6 text-base leading-relaxed text-navy/60">
                Today, we work with startups, mid-market companies, and
                enterprise teams across industries — delivering everything from
                AI-powered platforms to bespoke data tooling. Our engagements
                span HR technology, education, financial services, and beyond.
                The common thread is a commitment to solving real problems with
                durable, well-considered solutions.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-navy py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="Values"
              heading="What We Stand For"
              headingClassName="text-white"
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {values.map((value, i) => (
              <ScrollReveal key={value.number} delay={i * 120}>
                <div className="flex flex-col">
                  <span className="text-sm font-medium tracking-widest text-white/20">
                    {value.number}
                  </span>
                  <Separator className="my-5 bg-white/10" />
                  <h3 className="mt-6 text-lg font-medium text-white">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/50">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ── */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="Capabilities"
              heading="What We Bring"
              align="center"
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {capabilities.map((cap, i) => (
              <ScrollReveal key={cap.title} delay={i * 100}>
                <div className="border-t border-navy/10 pt-8">
                  <h3 className="font-heading text-xl text-navy">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-navy/50">
                    {cap.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl text-white">
              Let&apos;s Build Together
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/50">
              Whether you have a defined scope or an early-stage idea, we are
              ready to listen.
            </p>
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
