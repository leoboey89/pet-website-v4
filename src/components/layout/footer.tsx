import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = {
  "Our Foods": [
    { href: "/foods?category=dry", label: "Slow-Baked Dry Food" },
    { href: "/foods?category=freeze-dried", label: "Air-Dried" },
    { href: "/foods?category=treats", label: "Treats & Chews" },
    { href: "/foods?category=supplements", label: "Supplements" },
  ],
  Company: [
    { href: "/our-story", label: "Our Story" },
    { href: "/how-its-made", label: "How It's Made" },
    { href: "/our-standards", label: "Our Standards" },
    { href: "/journal", label: "Journal" },
  ],
  Support: [
    { href: "/feeding-calculator", label: "Feeding Calculator" },
    { href: "/where-to-buy", label: "Where to Buy" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact Us" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] text-[var(--color-cream)]">
      {/* Newsletter Section */}
      <div className="container-wide py-20 lg:py-28 border-b border-[var(--color-bark)]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-label text-[var(--color-terracotta-light)] mb-4">
            Stay in the loop
          </p>
          <h2 className="text-h2 mb-6">
            Stories, tips & new flavours — straight to your inbox.
          </h2>
          <p className="text-[var(--color-warm-gray)] mb-8">
            Join our community of pet parents who care about what goes into the
            bowl. No spam, just the good stuff.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-3.5 bg-[var(--color-bark)] text-[var(--color-cream)] placeholder-[var(--color-stone)] rounded-full border border-[var(--color-earth)] focus:outline-none focus:border-[var(--color-terracotta)] transition-colors text-sm"
            />
            <button type="submit" className="btn-shop whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Links Grid */}
      <div className="container-wide py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="font-[family-name:var(--font-display)] text-2xl font-light tracking-[-0.03em] mb-5 inline-block"
            >
              Kindred
            </Link>
            <p className="text-[var(--color-stone)] text-sm leading-relaxed mb-6">
              Thoughtfully crafted pet food from New Zealand. Because what goes
              into the bowl matters.
            </p>
            <a
              href="https://shop.kindred.my"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--color-terracotta-light)] text-sm hover:text-white transition-colors"
            >
              Visit our shop
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-label text-[var(--color-warm-gray)] mb-5">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[var(--color-stone)] hover:text-[var(--color-cream)] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container-wide py-6 border-t border-[var(--color-bark)]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[var(--color-stone)] text-xs">
          <p>&copy; {new Date().getFullYear()} Kindred Pet Food Sdn Bhd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/faq" className="hover:text-[var(--color-cream)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/faq" className="hover:text-[var(--color-cream)] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
