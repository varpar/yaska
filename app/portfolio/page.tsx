import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";
import { Separator } from "@/components/ui/separator";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";

export const metadata: Metadata = {
  title: "Portfolio — Yaska",
  description:
    "Selected projects showcasing our work across HR Tech, EdTech, and Enterprise solutions.",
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
      "Job seekers spend hours formatting resumes and guessing which keywords recruiters look for. Most online CV tools produce generic, cookie-cutter results that fail to differentiate candidates in competitive markets.",
    solution:
      "We engineered an AI-powered resume builder that analyzes job descriptions, suggests tailored content, optimizes for ATS systems, and produces professionally formatted CVs in minutes. Smart templates adapt to industry and seniority level.",
    results:
      "3x faster resume creation \u00b7 40% higher ATS pass rate \u00b7 10,000+ users in first quarter",
    tech: ["Next.js", "Python", "OpenAI", "PostgreSQL"],
  },
  {
    industry: "EdTech",
    title: "MBTI Career Planner",
    challenge:
      "Career planning is overwhelming. Students and professionals lack personalized guidance that accounts for their personality, strengths, and current market realities.",
    solution:
      "A comprehensive career planning platform built around MBTI personality assessments. Users complete an assessment, receive a detailed personality profile, and are matched with career paths aligned to their strengths. Includes skill gap analysis, learning roadmaps, and industry insights.",
    results:
      "15,000+ assessments completed \u00b7 85% user satisfaction rate \u00b7 Partnerships with 3 universities",
    tech: ["React", "Node.js", "MongoDB", "TypeScript"],
  },
  {
    industry: "Enterprise",
    title: "Excel Automation Suite",
    challenge:
      "Enterprise teams were spending 20+ hours per week on manual data entry, report generation, and cross-referencing spreadsheets. Errors were common and insights were perpetually delayed.",
    solution:
      "A suite of custom Excel automation tools including automated report generators, data validation pipelines, cross-system data sync, and interactive dashboards. Built with VBA and Python integrations that connect directly into existing workflows.",
    results:
      "300+ hours saved monthly \u00b7 95% reduction in data errors \u00b7 Deployed across 4 departments",
    tech: ["Excel VBA", "Python", "Power Query", "SharePoint"],
  },
];

/* ------------------------------------------------------------------ */
/*  Stats                                                              */
/* ------------------------------------------------------------------ */

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "20+", label: "Happy Clients" },
  { value: "3", label: "Industries" },
  { value: "98%", label: "Satisfaction" },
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
              label="Work"
              heading="Selected Projects"
              align="center"
            />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-navy/50 text-center">
              A disciplined approach to software delivery, measured by the
              outcomes our clients achieve.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Case Studies ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          {caseStudies.map((study, idx) => (
            <div key={study.title}>
              {idx > 0 && <Separator className="bg-navy/10" />}

              <ScrollReveal delay={idx * 100}>
                <div className="py-16">
                  {/* Industry */}
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-navy/40">
                    {study.industry}
                  </p>

                  {/* Project name */}
                  <h3 className="font-heading text-3xl md:text-4xl text-navy mt-3">
                    {study.title}
                  </h3>

                  {/* Thin rule */}
                  <div className="border-t border-navy/10 my-8" />

                  {/* Three columns */}
                  <div className="grid md:grid-cols-3 gap-8">
                    {/* Challenge */}
                    <div>
                      <p className="text-xs font-medium tracking-[0.2em] uppercase text-blue mb-3">
                        Challenge
                      </p>
                      <p className="text-sm leading-relaxed text-navy/60">
                        {study.challenge}
                      </p>
                    </div>

                    {/* Solution */}
                    <div>
                      <p className="text-xs font-medium tracking-[0.2em] uppercase text-blue mb-3">
                        Solution
                      </p>
                      <p className="text-sm leading-relaxed text-navy/60">
                        {study.solution}
                      </p>
                    </div>

                    {/* Results */}
                    <div>
                      <p className="text-xs font-medium tracking-[0.2em] uppercase text-blue mb-3">
                        Results
                      </p>
                      <p className="text-sm leading-relaxed font-medium text-navy">
                        {study.results}
                      </p>
                    </div>
                  </div>

                  {/* Tech stack */}
                  <p className="text-sm text-navy/40 mt-6">
                    {study.tech.join(" \u00b7 ")}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </section>

      {/* ── Metrics ── */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-5xl px-6">
          <ScrollReveal>
            <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-0">
              {stats.map((stat, idx) => (
                <div key={stat.label} className="flex items-center">
                  {idx > 0 && (
                    <Separator
                      orientation="vertical"
                      className="hidden sm:block h-14 mx-10 bg-navy/10"
                    />
                  )}
                  <div className="text-center">
                    <p className="font-heading text-3xl text-navy">
                      {stat.value}
                    </p>
                    <p className="text-xs text-navy/40 uppercase tracking-widest mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl text-white text-center">
              Your Project Could Be Next
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
              Let&rsquo;s discuss how we can deliver measurable results for your
              organization.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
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
