"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-navy/5">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="font-heading text-2xl font-bold tracking-tight text-navy select-none"
        >
          YASKA
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-[15px] font-medium tracking-wide uppercase text-navy transition-colors duration-200 hover:text-blue"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu — shadcn Sheet */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              />
            }
          >
            <Menu className="size-5 text-navy" />
          </SheetTrigger>

          <SheetContent side="right" className="bg-white w-72 rounded-none">
            <SheetHeader>
              <SheetTitle className="font-heading text-2xl font-bold tracking-tight text-navy">
                YASKA
              </SheetTitle>
              <SheetDescription className="sr-only">
                Navigation menu
              </SheetDescription>
            </SheetHeader>

            <nav className="flex flex-col gap-1 px-4 pt-6">
              {NAV_LINKS.map(({ label, href }) => (
                <SheetClose key={href} render={<Link href={href} />}>
                  <span className="block px-3 py-2.5 text-[15px] font-medium tracking-wide uppercase text-navy transition-colors duration-200 hover:text-blue">
                    {label}
                  </span>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
