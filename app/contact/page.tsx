import type { Metadata } from "next";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/ScrollReveal";
import ContactForm from "../components/ContactForm";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Contact — Yaska",
  description:
    "Get in touch with Yaska. Tell us about your project and we will respond within one business day.",
};

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-5xl px-6">
          <ScrollReveal>
            <SectionHeading
              label="Contact"
              heading="Get in Touch"
              align="center"
            />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="mx-auto mt-8 max-w-xl text-lg font-light text-navy/50 text-center">
              Tell us about your project. We respond within one business day.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Form + Contact Info ── */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-16 lg:grid-cols-5">
            {/* Left — Contact Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Right — Contact Info */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={200}>
                <div>
                  <div className="py-6">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-navy/40">
                      Email
                    </h3>
                    <a
                      href="mailto:hello@yaska.tech"
                      className="mt-2 inline-block text-navy hover:text-blue transition-colors"
                    >
                      hello@yaska.tech
                    </a>
                  </div>

                  <Separator className="bg-navy/10" />

                  <div className="py-6">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-navy/40">
                      Location
                    </h3>
                    <p className="mt-2 text-navy">
                      Working globally, based in India
                    </p>
                  </div>

                  <Separator className="bg-navy/10" />

                  <div className="py-6">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-navy/40">
                      Response Time
                    </h3>
                    <p className="mt-2 text-navy">
                      Within one business day
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
