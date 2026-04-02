import type { Metadata } from "next";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Yaska",
  description:
    "Get in touch with Yaska. Whether you have a detailed spec or just a spark of an idea, we'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <ScrollReveal>
            <SectionHeading
              label="Get in Touch"
              heading="Let's Talk About Your Project"
            />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-navy/70">
              Whether you have a detailed spec or just a spark of an idea — we&apos;d
              love to hear from you. Drop us a message and we&apos;ll get back to
              you within 24 hours.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Form + Sidebar ── */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
            {/* Left — Contact Form */}
            <ContactForm />

            {/* Right — Contact Info Sidebar */}
            <ScrollReveal delay={200}>
              <div className="relative overflow-hidden rounded-3xl bg-navy p-10 text-white">
                {/* Decorative sky circle */}
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-sky/20" />

                {/* Email Us */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    Email Us
                  </h3>
                  <a
                    href="mailto:hello@yaska.tech"
                    className="mt-2 inline-block text-lg font-medium text-sky transition-colors hover:text-sky/80"
                  >
                    hello@yaska.tech
                  </a>
                </div>

                <div className="my-8 h-px bg-white/10" />

                {/* Based In */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    Based In
                  </h3>
                  <p className="mt-2 text-lg font-medium">
                    Working globally, based in India
                  </p>
                </div>

                <div className="my-8 h-px bg-white/10" />

                {/* Response Time */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    Response Time
                  </h3>
                  <p className="mt-2 text-lg font-medium">
                    We typically respond within 24 hours
                  </p>
                </div>

                <div className="my-8 h-px bg-white/10" />

                {/* Follow Us */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    Follow Us
                  </h3>
                  <div className="mt-3 flex gap-6">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky transition-colors hover:text-sky/80"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky transition-colors hover:text-sky/80"
                    >
                      X / Twitter
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
