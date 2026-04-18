"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

interface NavbarProps {
  logoUrl?: string;
  siteName?: string;
}

export default function Navbar({ logoUrl, siteName = "PCDA" }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-stone-200"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            {logoUrl ? (
              <div className="relative w-10 h-10 lg:w-12 lg:h-12 rounded-full overflow-hidden ring-2 ring-forest-600/30 group-hover:ring-forest-600 transition-all">
                <Image
                  src={logoUrl}
                  alt={`${siteName} logo`}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-forest-700 flex items-center justify-center ring-2 ring-forest-600/30 group-hover:ring-forest-500 transition-all">
                <span className="text-white font-display font-bold text-sm lg:text-base">
                  PC
                </span>
              </div>
            )}
            <div className="hidden sm:block">
              <div
                className={`font-display font-bold text-lg leading-tight transition-colors ${
                  scrolled ? "text-forest-800" : "text-white drop-shadow"
                }`}
              >
                {siteName}
              </div>
              <div
                className={`font-body text-[10px] tracking-widest uppercase transition-colors ${
                  scrolled ? "text-earth-600" : "text-sand-200"
                }`}
              >
                Panagu Community
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 font-body text-sm font-semibold tracking-wide uppercase transition-colors group ${
                    scrolled
                      ? active
                        ? "text-forest-700"
                        : "text-stone-700 hover:text-forest-700"
                      : active
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-0.5 bg-earth-500 transition-transform origin-left ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
            <Link href="/contact" className="ml-4 btn-primary text-xs py-2.5">
              Get Involved
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden p-2 transition-colors ${
              scrolled ? "text-stone-700" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  open ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  open ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-white border-t border-stone-200 overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-3 font-body text-sm font-semibold tracking-wide uppercase rounded-lg transition-colors ${
                  active
                    ? "bg-forest-50 text-forest-700"
                    : "text-stone-700 hover:bg-stone-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link href="/contact" className="btn-primary w-full justify-center text-xs">
              Get Involved
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
