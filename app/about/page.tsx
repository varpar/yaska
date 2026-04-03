import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About — Yaska",
  description:
    "Yaska is a tech consulting company that partners with businesses to design, build, and deliver software solutions. Learn about our story, values, and what we bring to the table.",
};

const values = [
  {
    number: "01",
    title: "Clarity Over Complexity",
    description:
      "We build solutions that are as simple as they can be — and no simpler. Clear code, clear communication, clear outcomes.",
  },
  {
    number: "02",
    title: "Ownership Mentality",
    description:
      "We treat your project like our own. No hand-offs, no finger-pointing. We ship and we stand behind it.",
  },
  {
    number: "03",
    title: "Relentless Improvement",
    description:
      "Technology evolves and so do we. We stay sharp so your solutions stay ahead.",
  },
];

const capabilities = [
  {
    title: "Technical Depth",
    description:
      "Full-stack engineering, AI/ML, data pipelines, cloud infrastructure.",
  },
  {
    title: "Design Thinking",
    description:
      "User research, prototyping, and interfaces that people actually want to use.",
  },
  {
    title: "Strategic Perspective",
    description:
      "We don't just build what you ask for — we help you figure out what to build.",
  },
  {
    title: "Reliable Delivery",
    description:
      "Agile sprints, transparent timelines, and regular demos. No surprises.",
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
              label="About Us"
              heading="Technology With Purpose"
              align="center"
            />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
              Yaska is a tech consulting company that partners with businesses to
              design, build, and deliver software solutions. We believe great
              technology starts with understanding the problem — not jumping to
              code.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-12">
            {/* Text — 7 cols */}
            <ScrollReveal className="lg:col-span-7">
              <div>
                <SectionHeading
                  label="Our Story"
                  heading="How We Got Here"
                  align="left"
                />
                <p className="mt-8 text-base leading-relaxed text-navy/70 md:text-lg">
                  Founded with a simple belief: every business deserves access to
                  smart, well-built technology. Yaska started as a small team of
                  engineers and designers who were tired of seeing businesses
                  struggle with clunky tools and overpriced agencies. We set out
                  to build a consultancy that puts the client&apos;s outcome
                  first — not billable hours.
                </p>
                <p className="mt-6 text-base leading-relaxed text-navy/70 md:text-lg">
                  Today, we work with startups, SMBs, and enterprise teams across
                  industries — delivering everything from AI-powered platforms to
                  custom data tools. Our work spans HR tech, education, finance,
                  and beyond.
                </p>
              </div>
            </ScrollReveal>

            {/* Geometric visual — 5 cols */}
            <ScrollReveal delay={200} className="lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-md">
                <div className="absolute left-[10%] top-[10%] h-[55%] w-[55%] rounded-full bg-navy/90" />
                <div className="absolute right-[8%] top-[20%] h-[40%] w-[45%] rounded-2xl bg-blue/80" />
                <div className="absolute bottom-[12%] left-[25%] h-[40%] w-[40%] rounded-full bg-sky/70" />
                <div className="absolute bottom-[25%] right-[15%] h-[20%] w-[25%] rounded-xl bg-cream" />
                <div className="absolute bottom-[30%] left-[5%] h-[12%] w-[12%] rounded-full bg-navy/40" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Our Values ── */}
      <section className="bg-navy py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="Our Values"
              heading="What We Stand For"
              headingClassName="text-white"
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {values.map((value, i) => (
              <ScrollReveal key={value.number} delay={i * 150}>
                <div className="flex flex-col">
                  <span className="text-6xl font-bold leading-none text-sky/25">
                    {value.number}
                  </span>
                  <Separator className="my-5 bg-sky/30" />
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/70">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Bring ── */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="Our Capabilities"
              heading="What We Bring to the Table"
              align="center"
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-8 sm:grid-cols-2">
            {capabilities.map((cap, i) => (
              <ScrollReveal key={cap.title} delay={i * 100}>
                <Card className="group border-0 ring-0 bg-white shadow-[0_1px_3px_rgba(9,41,77,0.06)] hover:shadow-[0_20px_60px_rgba(9,41,77,0.12)] hover:-translate-y-2 transition-all duration-500 rounded-2xl overflow-hidden">
                  <div className="h-1 bg-gradient-to-r from-blue via-sky to-blue/40 w-0 group-hover:w-full transition-all duration-500" />
                  <CardHeader className="pt-8 pb-2 px-8">
                    <span className="text-3xl font-bold text-sky/20 mb-2 block">0{i + 1}</span>
                    <CardTitle className="text-navy font-semibold text-xl tracking-tight">
                      {cap.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-8 pb-8">
                    <CardDescription className="text-[15px] leading-relaxed text-navy/55">
                      {cap.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-6 mb-12">
        <div className="rounded-3xl bg-blue py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Let&apos;s Build Together
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80">
                Whether you have a clear spec or just an idea, we&apos;d love to
                hear about it.
              </p>
              <div className="mt-10">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full border-white text-white hover:bg-white hover:text-blue"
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
