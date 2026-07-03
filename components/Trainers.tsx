"use client";

import { Instagram, Twitter, Linkedin } from "lucide-react";
import { PhotoFrame } from "./ui/PhotoFrame";
import { Reveal } from "./ui/Reveal";

const TRAINERS = [
  { name: "Marcus Reid", role: "Strength & Powerlifting", years: "9 yrs" },
  { name: "Elena Cruz", role: "Bodybuilding Prep", years: "7 yrs" },
  { name: "Jonah Kade", role: "CrossFit & Conditioning", years: "6 yrs" },
  { name: "Priya Shah", role: "Yoga & Mobility", years: "8 yrs" },
];

export function Trainers() {
  return (
    <section id="trainers" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-xl mb-14">
          <p className="eyebrow mb-4">Our team</p>
          <h2 className="section-heading">
            Meet the <span className="text-accent">trainers</span>
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <div className="group relative rounded-3xl overflow-hidden border border-white/10 h-96">
                <PhotoFrame className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" label={t.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  {[Instagram, Twitter, Linkedin].map((Icon, idx) => (
                    <button
                      key={idx}
                      aria-label="Social link"
                      className="w-8 h-8 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-accent hover:text-black transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>

                <div className="absolute bottom-0 p-5">
                  <p className="text-[10px] uppercase tracking-widest text-accent mb-1">{t.years} experience</p>
                  <h3 className="font-display uppercase text-xl tracking-tight">{t.name}</h3>
                  <p className="text-xs text-muted mb-3">{t.role}</p>
                  <a href="#contact" className="text-xs uppercase tracking-widest border-b border-accent text-accent pb-0.5">
                    Book trainer
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
