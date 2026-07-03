"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Flame, Dumbbell, HeartPulse, Timer, Waves, Sparkles } from "lucide-react";
import { PhotoFrame } from "./ui/PhotoFrame";
import { Reveal } from "./ui/Reveal";

const PROGRAMS = [
  { title: "Personal Training", icon: Dumbbell, desc: "1:1 coaching built on your assessment." },
  { title: "Strength Training", icon: Flame, desc: "Progressive overload, tracked weekly." },
  { title: "CrossFit", icon: Timer, desc: "High-intensity functional workouts." },
  { title: "Bodybuilding", icon: Sparkles, desc: "Hypertrophy blocks with nutrition." },
  { title: "Weight Loss", icon: HeartPulse, desc: "Metabolic conditioning + macros." },
  { title: "Yoga & Recovery", icon: Waves, desc: "Mobility, breathwork, active rest." },
];

export function Programs() {
  return (
    <section id="programs" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-xl mb-14">
          <p className="eyebrow mb-4">What we train</p>
          <h2 className="section-heading">
            Best workout <span className="text-accent">program</span> made for you
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <motion.a
                href="#contact"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative block h-80 rounded-3xl overflow-hidden border border-white/10"
              >
                <PhotoFrame className="absolute inset-0 transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute top-5 left-5 w-11 h-11 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
                  <p.icon className="w-5 h-5 text-accent" />
                </div>
                <div className="absolute bottom-0 p-6">
                  <h3 className="font-display uppercase text-2xl tracking-tight mb-1">{p.title}</h3>
                  <p className="text-sm text-muted mb-3">{p.desc}</p>
                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-accent opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    Read more <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
