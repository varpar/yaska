import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Footer() {
  return (
    <footer className="bg-navy text-white border-t border-navy/80">
      {/* Thin top rule */}
      <div className="border-t border-white/10" />

      <div className="mx-auto max-w-7xl px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Column 1 — Brand */}
          <div>
            <Link
              href="/"
              className="font-sans text-xl font-semibold tracking-tight text-white"
            >
              YASKA
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Technology with purpose.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-white/50 transition-colors duration-200 hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a
                  href="mailto:hello@yaska.tech"
                  className="font-sans text-white/50 transition-colors duration-200 hover:text-white"
                >
                  hello@yaska.tech
                </a>
              </li>
              <li className="font-sans text-white/40">
                Working globally, based in India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-center font-sans text-[11px] text-white/25">
            &copy; {new Date().getFullYear()} Yaska. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
