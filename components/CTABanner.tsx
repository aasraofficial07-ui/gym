import { ArrowRight } from "lucide-react";
import { Reveal } from "./ui/Reveal";

export function CTABanner() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-accent/15 via-surface to-base border border-accent/20 px-10 py-16 text-center">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-accent/20 rounded-full blur-[100px]" />
            <h2 className="section-heading relative z-10 mb-6">
              Ready to transform <span className="text-accent">your life?</span>
            </h2>
            <a href="#contact" className="btn-accent relative z-10">
              Join Today <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
