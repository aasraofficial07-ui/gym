"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Reveal } from "./ui/Reveal";

const TESTIMONIALS = [
  {
    name: "Jordan Lee",
    role: "Member since 2022",
    text: "The monthly readouts changed how I train. I stopped guessing and started tracking — down 14kg and stronger than ever.",
  },
  {
    name: "Sofia Marin",
    role: "Member since 2021",
    text: "Coaches actually adjust the plan based on your numbers, not a generic template. Best gym I've trained at.",
  },
  {
    name: "Dev Patel",
    role: "Member since 2023",
    text: "Recovery zone alone is worth the membership. Sauna after leg day is non-negotiable now.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" className="py-28 lg:py-36">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <Reveal>
          <p className="eyebrow mb-4 justify-center">Testimonials</p>
          <h2 className="section-heading mb-12">
            What our clients <span className="text-accent">say</span>
          </h2>
        </Reveal>

        <div className="relative glass rounded-3xl p-10 min-h-[260px] flex flex-col items-center justify-center">
          <Quote className="w-8 h-8 text-accent/40 mb-4" />
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg text-white/90 max-w-xl mx-auto mb-6">
                &ldquo;{TESTIMONIALS[i].text}&rdquo;
              </p>
              <p className="font-display uppercase tracking-tight text-lg">{TESTIMONIALS[i].name}</p>
              <p className="text-xs text-muted">{TESTIMONIALS[i].role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-2 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-pill transition-all duration-300 ${
                  idx === i ? "w-6 bg-accent" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
