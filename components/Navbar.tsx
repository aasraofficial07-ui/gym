"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, Dumbbell } from "lucide-react";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#programs", label: "Programs" },
  { href: "#pricing", label: "Pricing" },
  { href: "#trainers", label: "Trainers" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-base/80 backdrop-blur-xl border-b border-white/10 py-3" : "py-6"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-2xl uppercase tracking-tight">
          <span className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
            <Dumbbell className="w-4 h-4 text-black" strokeWidth={2.5} />
          </span>
          Fittex
        </a>

        <ul className="hidden lg:flex items-center gap-8 font-body text-sm text-white/80">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative group py-1">
                {l.label}
                <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <button aria-label="Search" className="text-white/70 hover:text-accent transition-colors">
            <Search className="w-4 h-4" />
          </button>
          <a href="#contact" className="btn-accent">
            Join Now
          </a>
        </div>

        <button
          aria-label="Open menu"
          className="lg:hidden text-white"
          onClick={() => setOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-base/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex justify-between items-center px-6 py-6">
              <span className="font-display text-2xl uppercase">Fittex</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <ul className="flex flex-col items-center gap-6 mt-12 font-display text-3xl uppercase">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn-accent mt-4">
                Join Now
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
