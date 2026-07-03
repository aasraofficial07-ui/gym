"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Basic",
    price: 39,
    features: ["Gym floor access", "2 group classes / wk", "Locker access"],
    highlight: false,
  },
  {
    name: "Pro",
    price: 79,
    features: ["Unlimited classes", "Monthly assessment", "Nutrition check-in", "Sauna & recovery zone"],
    highlight: true,
  },
  {
    name: "Elite",
    price: 129,
    features: ["Everything in Pro", "Weekly 1:1 coaching", "Custom program", "Priority booking"],
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-28 lg:py-36 bg-surface/30 border-y border-line">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-xl mb-14">
          <p className="eyebrow mb-4">Membership</p>
          <h2 className="section-heading">
            Simple <span className="text-accent">pricing</span>
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8, rotateX: 2 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "rounded-3xl p-8 border relative",
                  p.highlight
                    ? "bg-gradient-to-b from-accent/10 to-transparent border-accent/40 shadow-glow lg:-translate-y-4"
                    : "glass"
                )}
              >
                {p.highlight && (
                  <span className="absolute -top-3 right-8 bg-accent text-black text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded-pill">
                    Most popular
                  </span>
                )}
                <h3 className="font-display uppercase text-2xl tracking-tight mb-4">{p.name}</h3>
                <div className="flex items-end gap-1 mb-6">
                  <span className="readout text-5xl">${p.price}</span>
                  <span className="text-muted text-sm mb-1.5">/ month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/85">
                      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={p.highlight ? "btn-accent w-full" : "btn-outline w-full"}>
                  Join Now
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
