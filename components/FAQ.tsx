"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./ui/Reveal";

const FAQS = [
  { q: "Do I need a trial before joining?", a: "No, but we recommend it — a free trial gets you a baseline assessment and a walkthrough of the floor before you commit." },
  { q: "Can I freeze or cancel my membership?", a: "Yes. All plans allow a pause of up to 60 days per year and cancellation with 30 days' notice." },
  { q: "Are the trainers included in every plan?", a: "Group coaching is included in Pro and Elite. Basic members can book 1:1 sessions à la carte." },
  { q: "What are your operating hours?", a: "5am–11pm on weekdays, 7am–9pm on weekends. Elite members get 24×7 keycard access." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 lg:py-36 bg-surface/30 border-y border-line">
      <div className="max-w-3xl mx-auto px-6">
        <Reveal className="mb-12">
          <p className="eyebrow mb-4">FAQ</p>
          <h2 className="section-heading">
            Questions, <span className="text-accent">answered</span>
          </h2>
        </Reveal>

        <div className="divide-y divide-line border-y border-line">
          {FAQS.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between py-6 text-left"
                aria-expanded={open === i}
              >
                <span className="font-display uppercase text-lg sm:text-xl tracking-tight pr-6">{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="shrink-0 text-accent">
                  <Plus className="w-5 h-5" />
                </motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-muted text-sm max-w-xl">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
