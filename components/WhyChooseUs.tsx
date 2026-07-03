import { BadgeCheck, Wrench, CalendarClock, Apple, Bed, UserCog } from "lucide-react";
import { Reveal } from "./ui/Reveal";

const ITEMS = [
  { icon: BadgeCheck, title: "Certified Coaches", desc: "Every trainer holds an accredited certification." },
  { icon: Wrench, title: "Modern Equipment", desc: "Refit on a two-year cycle, always serviced." },
  { icon: CalendarClock, title: "Flexible Membership", desc: "Pause, upgrade, or cancel anytime." },
  { icon: Apple, title: "Nutrition Support", desc: "Macro plans reviewed monthly." },
  { icon: Bed, title: "Recovery Zone", desc: "Sauna, stretch area, and cold plunge." },
  { icon: UserCog, title: "Personal Coaching", desc: "Programs adjusted to your readouts." },
];

export function WhyChooseUs() {
  return (
    <section className="py-28 lg:py-36 bg-surface/30 border-y border-line">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-xl mb-14">
          <p className="eyebrow mb-4">Why choose us</p>
          <h2 className="section-heading">
            Reliable fitness <span className="text-accent">services</span>
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line rounded-3xl overflow-hidden border border-line">
          {ITEMS.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05} className="bg-base p-8 hover:bg-surface transition-colors duration-300">
              <it.icon className="w-7 h-7 text-accent mb-5" strokeWidth={1.5} />
              <h3 className="font-display uppercase text-xl tracking-tight mb-2">{it.title}</h3>
              <p className="text-sm text-muted">{it.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
