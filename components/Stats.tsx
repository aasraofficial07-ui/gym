import { Counter } from "./ui/Counter";
import { Reveal } from "./ui/Reveal";

const STATS = [
  { to: 10000, suffix: "+", label: "Members" },
  { to: 50, suffix: "+", label: "Professional trainers" },
  { to: 20, suffix: "+", label: "Programs" },
  { to: 15, suffix: "", label: "Awards" },
];

export function Stats() {
  return (
    <section className="border-y border-line py-16 bg-surface/40">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="text-center lg:text-left">
            <Counter to={s.to} suffix={s.suffix} className="text-4xl lg:text-5xl" />
            <div className="readout-ticks w-16 mx-auto lg:mx-0 mt-2 mb-2" />
            <p className="text-xs uppercase tracking-wider text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
