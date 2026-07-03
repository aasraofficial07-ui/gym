import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Stats } from "@/components/Stats";
import { Programs } from "@/components/Programs";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Trainers } from "@/components/Trainers";
import { Pricing } from "@/components/Pricing";
import { BMICalculator } from "@/components/BMICalculator";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { MembershipForm } from "@/components/MembershipForm";
import { CTABanner } from "@/components/CTABanner";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Programs />
        <WhyChooseUs />
        <Trainers />
        <Pricing />
        <BMICalculator />
        <Testimonials />
        <FAQ />
        <MembershipForm />
        <CTABanner />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
