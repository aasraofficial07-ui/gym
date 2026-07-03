"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator } from "lucide-react";
import { Reveal } from "./ui/Reveal";

function classify(bmi: number) {
  if (bmi < 18.5) return { label: "Underweight", advice: "Focus on progressive strength work and a calorie surplus.", tone: "text-blue-400" };
  if (bmi < 25) return { label: "Healthy range", advice: "Maintain with balanced training and consistent nutrition.", tone: "text-accent" };
  if (bmi < 30) return { label: "Overweight", advice: "A structured program with a moderate deficit will help.", tone: "text-yellow-400" };
  return { label: "Obese range", advice: "We recommend starting with our Weight Loss program and a coach check-in.", tone: "text-red-400" };
}

export function BMICalculator() {
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(72);
  const [age, setAge] = useState(28);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const h = height / 100;
    const bmi = weight / (h * h);
    setResult(Math.round(bmi * 10) / 10);
  };

  const info = result !== null ? classify(result) : null;

  return (
    <section className="py-28 lg:py-36 bg-surface/30 border-y border-line">
      <div className="max-w-5xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <p className="eyebrow mb-4">Free tool</p>
          <h2 className="section-heading mb-4">
            Check your <span className="text-accent">BMI</span>
          </h2>
          <p className="text-muted max-w-sm">
            A quick baseline reading — the same first metric our coaches use to
            shape your program.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass rounded-3xl p-8">
            <div className="grid grid-cols-2 gap-5 mb-6">
              <label className="text-sm">
                <span className="text-xs uppercase tracking-widest text-muted block mb-2">Height (cm)</span>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 font-mono text-accent focus:border-accent outline-none"
                />
              </label>
              <label className="text-sm">
                <span className="text-xs uppercase tracking-widest text-muted block mb-2">Weight (kg)</span>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 font-mono text-accent focus:border-accent outline-none"
                />
              </label>
              <label className="text-sm">
                <span className="text-xs uppercase tracking-widest text-muted block mb-2">Age</span>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 font-mono text-accent focus:border-accent outline-none"
                />
              </label>
              <label className="text-sm">
                <span className="text-xs uppercase tracking-widest text-muted block mb-2">Gender</span>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as "male" | "female")}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:border-accent outline-none"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </label>
            </div>

            <button onClick={calculate} className="btn-accent w-full mb-6">
              <Calculator className="w-4 h-4" /> Calculate BMI
            </button>

            <AnimatePresence>
              {result !== null && info && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-white/10 pt-6 text-center overflow-hidden"
                >
                  <p className="readout text-5xl mb-1">{result}</p>
                  <div className="readout-ticks w-28 mx-auto mb-3" />
                  <p className={`text-sm font-semibold uppercase tracking-wider ${info.tone}`}>{info.label}</p>
                  <p className="text-sm text-muted mt-2 max-w-sm mx-auto">{info.advice}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
