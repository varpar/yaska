import type { Metadata } from "next";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import Button from "../components/Button";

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
      "3x faster resume creation • 40% higher ATS pass rate • Used by 10,000+ job seekers",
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
/*  Geometric visuals — unique CSS composition per project             */
/* ------------------------------------------------------------------ */

function GeometricVisualOne() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-cream md:h-full md:min-h-[360px]">
      {/* Large navy circle */}
      <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-navy opacity-90" />
      {/* Sky rectangle */}
      <div className="absolute bottom-12 left-8 h-32 w-44 rounded-2xl bg-sky opacity-80" />
      {/* Blue circle overlap */}
      <div className="absolute bottom-28 left-32 h-28 w-28 rounded-full bg-blue opacity-70" />
      {/* Small navy square */}
      <div className="absolute right-16 top-36 h-16 w-16 rounded-lg bg-navy opacity-60" />
      {/* Accent dot */}
      <div className="absolute bottom-8 right-12 h-10 w-10 rounded-full bg-sky" />
    </div>
  );
}

function GeometricVisualTwo() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-cream md:h-full md:min-h-[360px]">
      {/* Large sky rounded rect */}
      <div className="absolute -left-6 top-8 h-40 w-56 rounded-3xl bg-sky opacity-80" />
      {/* Navy circle */}
      <div className="absolute right-10 top-6 h-36 w-36 rounded-full bg-navy opacity-85" />
      {/* Blue bar */}
      <div className="absolute bottom-16 left-20 h-12 w-48 rounded-full bg-blue opacity-70" />
      {/* Small sky circle */}
      <div className="absolute bottom-10 right-16 h-20 w-20 rounded-full bg-sky opacity-60" />
      {/* Accent square */}
      <div className="absolute right-6 top-44 h-14 w-14 rounded-xl bg-navy opacity-50" />
    </div>
  );
}

function GeometricVisualThree() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-cream md:h-full md:min-h-[360px]">
      {/* Large blue rounded rect */}
      <div className="absolute -right-4 top-10 h-44 w-52 rounded-3xl bg-blue opacity-75" />
      {/* Navy pill */}
      <div className="absolute left-6 top-6 h-14 w-40 rounded-full bg-navy opacity-85" />
      {/* Sky circle */}
      <div className="absolute bottom-14 left-10 h-32 w-32 rounded-full bg-sky opacity-70" />
      {/* Small navy circle */}
      <div className="absolute bottom-8 right-20 h-16 w-16 rounded-full bg-navy opacity-60" />
      {/* Accent rectangle */}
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
            <SectionHeading label="Our Work" heading="Projects That Deliver Results" />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy/70">
              A selection of projects where we partnered with clients to build
              technology that made a measurable difference.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Case Studies ── */}
      <section className="bg-cream/40 py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6">
          {caseStudies.map((study, idx) => {
            const Visual = geometricVisuals[idx];
            const isEven = idx % 2 === 1;

            return (
              <ScrollReveal key={study.title} delay={idx * 100}>
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
                  <div
                    className={`flex flex-col ${
                      isEven ? "md:flex-row-reverse" : "md:flex-row"
                    }`}
                  >
                    {/* Text content */}
                    <div className="flex flex-1 flex-col justify-center p-10 md:p-16">
                      {/* Industry pill */}
                      <span className="mb-4 inline-block w-fit rounded-full bg-sky/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
                        {study.industry}
                      </span>

                      <h3 className="text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
                        {study.title}
                      </h3>

                      {/* Challenge */}
                      <div className="mt-8">
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-blue">
                          The Challenge
                        </h4>
                        <p className="mt-2 leading-relaxed text-navy/70">
                          {study.challenge}
                        </p>
                      </div>

                      {/* Solution */}
                      <div className="mt-6">
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-blue">
                          Our Solution
                        </h4>
                        <p className="mt-2 leading-relaxed text-navy/70">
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
                          <span
                            key={tag}
                            className="rounded-full border border-navy/15 bg-cream px-3 py-1 text-xs font-medium text-navy/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Geometric visual */}
                    <div className="flex flex-1 items-center justify-center p-6 md:p-10">
                      <Visual />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-navy py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Your Project Could Be Next
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Let&rsquo;s discuss how we can help you build something remarkable.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <div className="mt-10">
              <Button
                href="/contact"
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-navy"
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
