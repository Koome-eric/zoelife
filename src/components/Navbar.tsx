"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf, Phone } from "lucide-react";
import { businessInfo } from "@/lib/content";

const links = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- standard "close mobile nav on route change" pattern
    if (open) setOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(11,61,46,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-5 md:px-8 md:py-4">
        <Link
          href="/"
          className="focus-ring group flex items-center gap-2"
          aria-label="Zoelife Enterprises home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pine text-zest-light transition-transform group-hover:rotate-12">
            <Leaf size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-pine sm:text-lg">
            Zoelife <span className="text-zest">Enterprises</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`focus-ring relative text-sm font-medium tracking-wide transition-colors ${
                pathname === l.href ? "text-pine" : "text-ink/70 hover:text-pine"
              }`}
            >
              {l.label}
              {pathname === l.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-zest"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${businessInfo.phoneIntl}`}
            className="focus-ring flex items-center gap-1.5 text-sm font-medium text-ink/70 hover:text-pine"
          >
            <Phone size={15} /> {businessInfo.phone}
          </a>
          <Link
            href="/booking"
            className="focus-ring rounded-full bg-zest px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-zest/30 transition-all hover:bg-pine hover:shadow-md hover:-translate-y-0.5"
          >
            Book a Service
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="focus-ring flex h-10 w-10 items-center justify-center rounded-full text-pine md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-pine/10 bg-paper md:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="focus-ring rounded-lg px-3 py-3 text-base font-medium text-ink/80 hover:bg-mist hover:text-pine"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/booking"
                className="focus-ring mt-2 rounded-full bg-zest px-5 py-3 text-center text-base font-semibold text-white"
              >
                Book a Service
              </Link>
              <a
                href={`tel:${businessInfo.phoneIntl}`}
                className="focus-ring mt-1 flex items-center justify-center gap-2 py-2 text-sm text-ink/60"
              >
                <Phone size={15} /> {businessInfo.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
