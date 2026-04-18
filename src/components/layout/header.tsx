"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/foods", label: "Our Foods" },
  { href: "/our-story", label: "Our Story" },
  { href: "/how-its-made", label: "How It's Made" },
  { href: "/our-standards", label: "Our Standards" },
  { href: "/journal", label: "Journal" },
  { href: "/where-to-buy", label: "Where to Buy" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[var(--color-ink)] text-[var(--color-cream)] py-2.5 text-center px-4">
        <a
          href="https://shop.kindred.my"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[10px] sm:text-[var(--text-caption)] tracking-[0.08em] sm:tracking-[0.1em] uppercase hover:text-[var(--color-terracotta-light)] transition-colors"
        >
          <span className="sm:hidden">Free delivery over RM 80</span>
          <span className="hidden sm:inline">Free delivery over RM 80 on our shop</span>
          <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        </a>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-[var(--color-cream)]/95 backdrop-blur-xl shadow-[0_1px_0_var(--color-border)]"
            : "bg-transparent"
        )}
      >
        <div className="container-wide flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link
            href="/"
            className="relative z-50 font-[family-name:var(--font-display)] text-2xl lg:text-3xl font-light tracking-[-0.03em] text-[var(--color-ink)]"
          >
            Kindred
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[var(--text-small)] tracking-[0.04em] text-[var(--color-earth)] hover:text-[var(--color-ink)] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[var(--color-terracotta)] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="https://shop.kindred.my"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2.5 px-5"
            >
              Shop
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden relative z-50 p-2 -mr-2"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          >
            {isMobileOpen ? (
              <X className="w-6 h-6 text-[var(--color-cream)]" />
            ) : (
              <Menu className="w-6 h-6 text-[var(--color-ink)]" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[var(--color-ink)] transition-all duration-500",
          isMobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-col justify-center items-center h-full gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className={cn(
                "text-h3 text-[var(--color-cream)] hover:text-[var(--color-terracotta-light)] transition-all duration-300",
                isMobileOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              )}
              style={{ transitionDelay: `${i * 60 + 200}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://shop.kindred.my"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shop mt-4"
            onClick={() => setIsMobileOpen(false)}
          >
            Shop Online
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </nav>
      </div>
    </>
  );
}
