import Link from "next/link";
import { Separator } from "@/components/ui/separator";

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
      {/* Decorative accent — three sky bars decreasing in width */}
      <div className="flex items-center gap-3 px-8 pt-1">
        <div className="h-[2px] w-16 bg-sky" />
        <div className="h-[2px] w-6 bg-sky/50" />
        <div className="h-[2px] w-3 bg-sky/30" />
      </div>

      <div className="mx-auto max-w-7xl px-8 py-16">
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
              Technology with purpose.
            </p>
            <p className="mt-6 text-xs text-white/40">
              &copy; 2024 Yaska. All rights reserved.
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
              <li className="text-white/70">
                Working globally, based in India
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <p className="text-center text-xs text-white/30">
          Crafted with care by Yaska.
        </p>
      </div>
    </footer>
  );
}
