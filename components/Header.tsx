"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dienstleistungen", label: "Dienstleistungen" },
  { href: "/projekte", label: "Projekte" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-md supports-[backdrop-filter]:bg-white/50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center h-10">
          <Image
            src="/images/logo-neu-transparent-253x48.png"
            alt="Malergeschäft De Biasi"
            width={253}
            height={48}
            className="h-full w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/kontakt"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Anfrage stellen
          </Link>
          <button
            type="button"
            className="md:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-md -mr-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menü öffnen"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-white/80 backdrop-blur-md">
          <nav className="container mx-auto flex flex-col px-4 py-4 gap-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "py-3.5 text-base font-medium text-muted-foreground hover:text-foreground -mx-2 px-2 rounded-md min-h-[44px] flex items-center",
                  link.href === "/" && "text-foreground"
                )}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/kontakt"
              className="mt-2 inline-flex items-center justify-center rounded-md bg-primary px-4 py-3.5 text-base font-medium text-primary-foreground min-h-[44px]"
              onClick={() => setMobileOpen(false)}
            >
              Anfrage stellen
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
