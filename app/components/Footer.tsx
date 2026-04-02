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
    <footer className="bg-navy text-white">
      {/* Decorative accent */}
      <div className="flex items-center gap-3 px-6 pt-1">
        <div className="h-[2px] w-16 bg-sky" />
        <div className="h-[2px] w-6 bg-sky/50" />
        <div className="h-[2px] w-3 bg-sky/30" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Column 1 — Brand */}
          <div>
            <Link
              href="/"
              className="text-2xl font-extrabold tracking-tight text-white"
            >
              YASKA
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Technology consulting that moves the needle.
              <br />
              We build what matters.
            </p>
            <p className="mt-6 text-xs text-white/40">
              &copy; {new Date().getFullYear()} Yaska. All rights reserved.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-sky mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-sky transition-colors duration-200 hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-sky mb-5">
              Contact
            </h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li>
                <a
                  href="mailto:hello@yaska.tech"
                  className="text-sky transition-colors duration-200 hover:text-white"
                >
                  hello@yaska.tech
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/70">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Remote-first, globally distributed</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
