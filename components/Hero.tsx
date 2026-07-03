"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PhotoFrame } from "./ui/PhotoFrame";
import { Counter } from "./ui/Counter";

const READOUTS = [
  { label: "Calories", value: "312", unit: "kcal", pos: "left-[-6%] top-[18%]", delay: 0 },
  { label: "Heart Rate", value: "128", unit: "bpm", pos: "right-[-4%] top-[10%]", delay: 0.6 },
  { label: "Weight", value: "82.4", unit: "kg", pos: "left-[-2%] bottom-[22%]", delay: 1.2 },
  { label: "Session", value: "47:12", unit: "min", pos: "right-[2%] bottom-[8%]", delay: 1.8 },
];

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center pt-28 pb-16 overflow-hidden">
      {/* ambient glow */}
      <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] bg-accent/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center w-full relative z-10">
        {/* Left: copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-6"
          >
            Strength &amp; Performance Club — Est. 1999
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-heading text-6xl sm:text-7xl lg:text-8xl"
          >
            Sculpt your body,
            <br />
            <span className="text-accent">elevate</span> your spirit
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-md text-muted text-lg"
          >
            Programs built around your actual numbers — not guesswork. Certified
            coaches, real equipment, measurable progress.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-accent">
              Join Now <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#programs" className="btn-outline">
              Book Free Trial
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-14 flex items-center gap-6"
          >
            <div>
              <Counter to={10000} suffix="+" className="text-3xl" />
              <div className="readout-ticks w-24 mt-1 mb-1.5" />
              <p className="text-xs text-muted uppercase tracking-wider">Active members</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div>
              <Counter to={15} className="text-3xl" />
              <div className="readout-ticks w-24 mt-1 mb-1.5" />
              <p className="text-xs text-muted uppercase tracking-wider">Awards won</p>
            </div>
          </motion.div>
        </div>

        {/* Right: athlete photo + floating readout chips */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10"
          >
            <PhotoFrame className="absolute inset-0" label="Athlete — hero.jpg" />
            <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-transparent" />
          </motion.div>

          {READOUTS.map((r) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 + r.delay * 0.15 }}
              className={`hidden md:block absolute ${r.pos} glass rounded-2xl px-4 py-3 shadow-glow animate-floaty`}
              style={{ animationDelay: `${r.delay}s` }}
            >
              <p className="text-[10px] uppercase tracking-widest text-muted mb-1">{r.label}</p>
              <p className="readout text-xl">
                {r.value}
                <span className="text-xs ml-1 text-white/50">{r.unit}</span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}
