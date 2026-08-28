import React from "react";
import { motion } from "framer-motion";
import { UserPlus, Settings2, Rocket } from "lucide-react";

const steps = [
  { icon: UserPlus, title: "Create Your Account", desc: "Sign up in seconds and set up your workspace." },
  { icon: Settings2, title: "Connect & Configure", desc: "Connect your tools and customize ZOOX AI to your workflow." },
  { icon: Rocket, title: "Automate & Grow", desc: "Let ZOOX AI automate repetitive work while you focus on what matters." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-violet">How It Works</p>
        <h2 className="mt-3 font-display text-3xl font-bold lg:text-4xl">Simple Steps, Powerful Results</h2>
      </div>

      <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
        <div className="absolute left-[16.5%] right-[16.5%] top-6 hidden h-px bg-gradient-to-r from-brand-violet/50 via-white/10 to-brand-blue/50 sm:block" />
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="glass-card relative p-6 text-center sm:text-left"
          >
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold shadow-glow-sm sm:mx-0">
              {i + 1}
            </div>
            <s.icon size={22} className="mx-auto mb-3 text-brand-violet sm:mx-0" />
            <h3 className="font-display text-base font-bold">{s.title}</h3>
            <p className="mt-2 text-sm text-white/55">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
