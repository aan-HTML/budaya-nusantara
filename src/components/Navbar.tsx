"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { href: "/#peta", label: "Peta" },
  { href: "/#provinsi", label: "Provinsi" },
  { href: "/#pilar", label: "Pilar Budaya" },
  { href: "/#tahukah", label: "Tahukah Kamu" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-bg/80 border-b border-line shadow-[0_4px_24px_-12px_rgba(31,26,23,0.18)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 md:h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-bg shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]">
            <span className="font-display text-lg leading-none">B</span>
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-bg" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg md:text-xl text-ink">
              Budaya <span className="text-primary">Nusantara</span>
            </div>
            <div className="text-[10px] tracking-[0.22em] text-gold-deep uppercase -mt-0.5">
              Sabang · Merauke
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-full text-sm text-ink-soft hover:text-primary hover:bg-bg-soft transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#provinsi"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-ink text-bg px-4 py-2 text-sm font-medium hover:bg-primary transition-colors"
          >
            Mulai Jelajah
          </Link>
        </nav>

        <button
          aria-label="Buka menu"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg/70"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-bg/95 backdrop-blur-md">
          <div className="px-5 py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-ink-soft hover:bg-bg-soft hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
