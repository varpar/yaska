import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";

export const metadata: Metadata = {
  title: "Portfolio — Yaska",
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

type CaseStudy = {
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  results: string;
  tech: string[];
};

const caseStudies: CaseStudy[] = [
  {
    industry: "HR Tech",
    title: "AI CV Maker",
    challenge:
      "Job seekers spend hours formatting resumes and guessing which keywords recruiters look for. Most online CV tools produce generic, cookie-cutter results that don't stand out.",
    solution:
      "We built an AI-powered resume builder that analyzes job descriptions, suggests tailored content, optimizes for ATS systems, and produces beautifully formatted CVs in minutes. Smart templates adapt to industry and seniority level.",
    results:
      "3x faster resume creation • 40% higher ATS pass rate • 10,000+ users",
    tech: ["Next.js", "Python", "OpenAI", "PostgreSQL"],
  },
  {
    industry: "EdTech",
    title: "MBTI Career Planner",
    challenge:
      "Career planning is overwhelming. Students and professionals lack personalized guidance that accounts for their personality, strengths, and market realities.",
    solution:
      "A comprehensive career planning platform built around MBTI personality assessments. Users take an assessment, receive a detailed personality profile, and get matched with career paths that align with their strengths. Includes skill gap analysis, learning roadmaps, and industry insights.",
    results:
      "15,000+ assessments completed • 85% user satisfaction rate • Partnerships with 3 universities",
    tech: ["React", "Node.js", "MongoDB", "TypeScript"],
  },
  {
    industry: "Enterprise",
    title: "Excel Automation Suite",
    challenge:
      "Enterprise teams were spending 20+ hours per week on manual data entry, report generation, and cross-referencing spreadsheets. Errors were common, and insights were always delayed.",
    solution:
      "A suite of custom Excel automation tools including automated report generators, data validation pipelines, cross-system data sync, and interactive dashboards. Built with VBA and Python integrations that plug directly into existing workflows.",
    results:
      "300+ hours saved monthly • 95% reduction in data errors • Deployed across 4 departments",
    tech: ["Excel VBA", "Python", "Power Query", "SharePoint"],
  },
];

/* ------------------------------------------------------------------ */
/*  Stats                                                              */
/* ------------------------------------------------------------------ */

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "20+", label: "Happy Clients" },
  { value: "3", label: "Industries Served" },
  { value: "98%", label: "Client Satisfaction" },
];

/* ------------------------------------------------------------------ */
/*  Geometric visuals — unique CSS composition per project             */
/* ------------------------------------------------------------------ */

function GeometricVisualOne() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-cream md:h-full md:min-h-[360px]">
      <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-navy opacity-90" />
      <div className="absolute bottom-12 left-8 h-32 w-44 rounded-2xl bg-sky opacity-80" />
      <div className="absolute bottom-28 left-32 h-28 w-28 rounded-full bg-blue opacity-70" />
      <div className="absolute right-16 top-36 h-16 w-16 rounded-lg bg-navy opacity-60" />
      <div className="absolute bottom-8 right-12 h-10 w-10 rounded-full bg-sky" />
    </div>
  );
}

function GeometricVisualTwo() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-cream md:h-full md:min-h-[360px]">
      <div className="absolute -left-6 top-8 h-40 w-56 rounded-3xl bg-sky opacity-80" />
      <div className="absolute right-10 top-6 h-36 w-36 rounded-full bg-navy opacity-85" />
      <div className="absolute bottom-16 left-20 h-12 w-48 rounded-full bg-blue opacity-70" />
      <div className="absolute bottom-10 right-16 h-20 w-20 rounded-full bg-sky opacity-60" />
      <div className="absolute right-6 top-44 h-14 w-14 rounded-xl bg-navy opacity-50" />
    </div>
  );
}

function GeometricVisualThree() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-cream md:h-full md:min-h-[360px]">
      <div className="absolute -right-4 top-10 h-44 w-52 rounded-3xl bg-blue opacity-75" />
      <div className="absolute left-6 top-6 h-14 w-40 rounded-full bg-navy opacity-85" />
      <div className="absolute bottom-14 left-10 h-32 w-32 rounded-full bg-sky opacity-70" />
      <div className="absolute bottom-8 right-20 h-16 w-16 rounded-full bg-navy opacity-60" />
      <div className="absolute left-36 top-24 h-20 w-12 rounded-xl bg-sky opacity-50" />
    </div>
  );
}

const geometricVisuals = [
  GeometricVisualOne,
  GeometricVisualTwo,
  GeometricVisualThree,
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function PortfolioPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <ScrollReveal>
            <SectionHeading
              label="Our Work"
              heading="Projects That Deliver Results"
              align="center"
            />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-center">
              A selection of projects where we partnered with clients to build
              technology that made a measurable difference.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Case Studies ── */}
      <section className="bg-cream/40 py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6">
          {caseStudies.map((study, idx) => {
            const Visual = geometricVisuals[idx];
            const isReversed = idx % 2 === 1;

            return (
              <ScrollReveal key={study.title} delay={idx * 100}>
                <Card
                  className={cn(
                    "rounded-3xl overflow-hidden border-0 ring-0 shadow-[0_2px_8px_rgba(9,41,77,0.06)] hover:shadow-[0_25px_70px_rgba(9,41,77,0.1)] transition-all duration-500 p-0 gap-0"
                  )}
                >
                  <CardContent className="p-0">
                    <div
                      className={cn(
                        "grid grid-cols-1 lg:grid-cols-12",
                        isReversed && "direction-rtl"
                      )}
                    >
                      {/* Text content */}
                      <div
                        className={cn(
                          "lg:col-span-7 p-10 md:p-14 flex flex-col justify-center",
                          isReversed && "lg:order-2 direction-ltr"
                        )}
                      >
                        <Badge
                          variant="secondary"
                          className="bg-navy/5 text-navy/70 border-0 ring-1 ring-navy/10 w-fit rounded-full px-4 py-1 text-xs font-medium uppercase tracking-widest"
                        >
                          {study.industry}
                        </Badge>

                        <CardTitle className="text-3xl font-bold text-navy mt-4">
                          {study.title}
                        </CardTitle>

                        {/* Challenge */}
                        <div className="mt-8">
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-blue">
                            Challenge
                          </h4>
                          <p className="mt-2 leading-relaxed text-muted-foreground">
                            {study.challenge}
                          </p>
                        </div>

                        {/* Solution */}
                        <div className="mt-6">
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-blue">
                            Solution
                          </h4>
                          <p className="mt-2 leading-relaxed text-muted-foreground">
                            {study.solution}
                          </p>
                        </div>

                        {/* Results */}
                        <div className="mt-6">
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-blue">
                            Results
                          </h4>
                          <p className="mt-2 font-semibold leading-relaxed text-navy">
                            {study.results}
                          </p>
                        </div>

                        {/* Tech stack */}
                        <div className="mt-8 flex flex-wrap gap-2">
                          {study.tech.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-navy/60 border-navy/10 bg-cream/50 rounded-full px-3 py-0.5 text-xs font-normal">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Geometric visual */}
                      <div
                        className={cn(
                          "lg:col-span-5 flex items-center justify-center p-6 md:p-10",
                          isReversed && "lg:order-1 direction-ltr"
                        )}
                      >
                        <Visual />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="px-6 my-12">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl bg-white py-16 rounded-3xl shadow-[0_2px_8px_rgba(9,41,77,0.06)] ring-0 border-0">
            <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-0">
              {stats.map((stat, idx) => (
                <div key={stat.label} className="flex items-center">
                  {idx > 0 && (
                    <Separator
                      orientation="vertical"
                      className="hidden sm:block h-16 mx-8"
                    />
                  )}
                  <div className="text-center px-6">
                    <p className="text-4xl font-bold text-blue">{stat.value}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── CTA ── */}
      <section className="px-6 mb-12">
        <div className="mx-auto max-w-7xl bg-navy py-20 rounded-3xl">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Your Project Could Be Next
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                Let&rsquo;s discuss how we can help you build something
                remarkable.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <div className="mt-10">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full border-2 border-white bg-transparent text-white hover:bg-white hover:text-navy"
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
