"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { Reveal } from "./ui/Reveal";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  goal: z.string().min(1, "Select a goal"),
  plan: z.string().min(1, "Select a plan"),
  time: z.string().min(1, "Select a preferred time"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function MembershipForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    // In production: send to your API route / CRM here.
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass =
    "w-full bg-black/40 border rounded-xl px-4 py-2.5 text-sm focus:border-accent outline-none transition-colors";

  return (
    <section id="contact" className="py-28 lg:py-36">
      <div className="max-w-2xl mx-auto px-6">
        <Reveal className="text-center mb-12">
          <p className="eyebrow mb-4 justify-center">Get started</p>
          <h2 className="section-heading">
            Book your <span className="text-accent">free trial</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-3xl p-8 grid sm:grid-cols-2 gap-5 relative">
            <div className="sm:col-span-1">
              <input
                placeholder="Full name"
                {...register("name")}
                className={`${inputClass} ${errors.name ? "border-red-500" : "border-white/10"}`}
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div className="sm:col-span-1">
              <input
                placeholder="Email address"
                {...register("email")}
                className={`${inputClass} ${errors.email ? "border-red-500" : "border-white/10"}`}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div className="sm:col-span-1">
              <input
                placeholder="Phone number"
                {...register("phone")}
                className={`${inputClass} ${errors.phone ? "border-red-500" : "border-white/10"}`}
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
            </div>

            <div className="sm:col-span-1">
              <select {...register("goal")} className={`${inputClass} ${errors.goal ? "border-red-500" : "border-white/10"}`} defaultValue="">
                <option value="" disabled>Primary goal</option>
                <option>Weight loss</option>
                <option>Muscle gain</option>
                <option>General fitness</option>
                <option>Competition prep</option>
              </select>
              {errors.goal && <p className="text-red-400 text-xs mt-1">{errors.goal.message}</p>}
            </div>

            <div className="sm:col-span-1">
              <select {...register("plan")} className={`${inputClass} ${errors.plan ? "border-red-500" : "border-white/10"}`} defaultValue="">
                <option value="" disabled>Membership plan</option>
                <option>Basic</option>
                <option>Pro</option>
                <option>Elite</option>
              </select>
              {errors.plan && <p className="text-red-400 text-xs mt-1">{errors.plan.message}</p>}
            </div>

            <div className="sm:col-span-1">
              <select {...register("time")} className={`${inputClass} ${errors.time ? "border-red-500" : "border-white/10"}`} defaultValue="">
                <option value="" disabled>Preferred time</option>
                <option>Morning (6–10am)</option>
                <option>Midday (10am–2pm)</option>
                <option>Evening (5–9pm)</option>
              </select>
              {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time.message}</p>}
            </div>

            <div className="sm:col-span-2">
              <textarea
                placeholder="Anything else we should know?"
                rows={3}
                {...register("message")}
                className={`${inputClass} border-white/10 resize-none`}
              />
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-accent sm:col-span-2 disabled:opacity-60">
              {isSubmitting ? "Sending..." : (<> <Send className="w-4 h-4" /> Book Free Trial </>)}
            </button>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-base/95 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center gap-3"
                >
                  <CheckCircle2 className="w-12 h-12 text-accent" />
                  <p className="font-display uppercase text-2xl tracking-tight">You&rsquo;re in</p>
                  <p className="text-sm text-muted">We&rsquo;ll reach out within 24 hours.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
