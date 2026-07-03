"use client";

import { Check } from "lucide-react";
import { PhotoFrame } from "./ui/PhotoFrame";
import { Reveal } from "./ui/Reveal";

const FEATURES = [
  "Modern facilities, refit every 2 years",
  "Certified professional trainers",
  "Custom nutrition plans",
  "24×7 keycard access",
];

export function About() {
  return (
    <section id="about" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="relative h-[26rem] lg:h-[32rem]">
            <div className="absolute top-0 left-0 w-[70%] h-[80%] rounded-3xl overflow-hidden border border-white/10">
              <PhotoFrame className="absolute inset-0" label="Training floor" />
            </div>
            <div className="absolute bottom-0 right-0 w-[55%] h-[55%] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <PhotoFrame className="absolute inset-0" variant="light" label="Coaching session" />
            </div>
            <div className="absolute top-6 right-2 glass rounded-2xl px-5 py-4 text-center">
              <p className="readout text-3xl">25+</p>
              <p className="text-[10px] uppercase tracking-widest text-muted mt-1">Years of<br/>experience</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow mb-4">About the club</p>
            <h2 className="section-heading mb-6">
              Dedicated to igniting your <span className="text-accent">fitness health</span>
            </h2>
            <p className="text-muted text-lg max-w-lg">
              We built Fittex around one idea: fitness sticks when it's measured. Every
              member gets a baseline assessment, a program tied to their numbers, and a
              coach who checks the readout — not just the mirror.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent" strokeWidth={3} />
                  </span>
                  <span className="text-white/85">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <a href="#programs" className="btn-accent mt-10">
              More About Us
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
