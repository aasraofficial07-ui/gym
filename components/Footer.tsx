"use client";

import { Dumbbell, Instagram, Twitter, Youtube, Facebook } from "lucide-react";

const LINK_GROUPS = [
  {
    title: "Quick links",
    links: ["About", "Programs", "Pricing", "Trainers", "Contact"],
  },
  {
    title: "Programs",
    links: ["Personal Training", "CrossFit", "Bodybuilding", "Weight Loss", "Yoga"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12 mb-16">
          <div>
            <a href="#top" className="flex items-center gap-2 font-display text-2xl uppercase tracking-tight mb-4">
              <span className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <Dumbbell className="w-4 h-4 text-black" strokeWidth={2.5} />
              </span>
              Fittex
            </a>
            <p className="text-sm text-muted max-w-xs mb-6">
              Elite strength &amp; performance club. Programs built around your numbers.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {LINK_GROUPS.map((g) => (
            <div key={g.title}>
              <h4 className="font-display uppercase tracking-tight text-sm mb-4 text-white/60">{g.title}</h4>
              <ul className="space-y-2.5 text-sm text-muted">
                {g.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-accent transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display uppercase tracking-tight text-sm mb-4 text-white/60">Newsletter</h4>
            <p className="text-sm text-muted mb-4">Training tips, no spam.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 min-w-0 bg-black/40 border border-white/10 rounded-pill px-4 py-2.5 text-sm focus:border-accent outline-none"
              />
              <button type="submit" className="btn-accent px-5 py-2.5 text-xs whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-muted mt-6">Mon–Fri: 5am–11pm<br/>Sat–Sun: 7am–9pm</p>
          </div>
        </div>

        <div className="pt-8 border-t border-line flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted">
          <p>© {new Date().getFullYear()} Fittex. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
