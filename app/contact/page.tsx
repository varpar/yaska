import type { Metadata } from "next";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import ContactForm from "../components/ContactForm";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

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
              align="center"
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
              <Card className="bg-navy text-white border-0 rounded-2xl overflow-hidden relative">
                <CardContent className="space-y-0 p-8 lg:p-10">
                  {/* Email Us */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
                      Email Us
                    </h3>
                    <a
                      href="mailto:hello@yaska.tech"
                      className="mt-2 inline-block text-lg font-medium text-sky transition-colors hover:text-white"
                    >
                      hello@yaska.tech
                    </a>
                  </div>

                  <Separator className="my-8 bg-white/10" />

                  {/* Based In */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
                      Based In
                    </h3>
                    <p className="mt-2 text-lg font-medium">
                      Working globally, based in India
                    </p>
                  </div>

                  <Separator className="my-8 bg-white/10" />

                  {/* Response Time */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
                      Response Time
                    </h3>
                    <p className="mt-2 text-lg font-medium">
                      We typically respond within 24 hours
                    </p>
                  </div>

                  <Separator className="my-8 bg-white/10" />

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
                        className="text-sky transition-colors hover:text-white"
                      >
                        LinkedIn
                      </a>
                      <a
                        href="https://x.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky transition-colors hover:text-white"
                      >
                        X / Twitter
                      </a>
                    </div>
                  </div>
                </CardContent>

                {/* Decorative sky circle */}
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-sky/10" />
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
