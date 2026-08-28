import React from "react";
import { motion } from "framer-motion";
import { PenTool, BarChart2, Bot, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: PenTool,
    title: "AI Content Generation",
    desc: "Create high-quality content in seconds with advanced AI models.",
    glow: "from-brand-violet/30",
  },
  {
    icon: BarChart2,
    title: "Smart Data Analysis",
    desc: "Analyze data, get insights, and visualize results effortlessly.",
    glow: "from-brand-blue/30",
  },
  {
    icon: Bot,
    title: "Task Automation",
    desc: "Automate repetitive tasks and workflows, and save hours of your time.",
    glow: "from-emerald-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Private",
    desc: "Enterprise-grade security to keep your data safe and private.",
    glow: "from-amber-500/30",
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-violet">Features</p>
        <h2 className="mt-3 font-display text-3xl font-bold lg:text-4xl">
          Powerful Features to Supercharge Your Workflow
        </h2>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card group relative overflow-hidden p-6 transition-transform hover:-translate-y-1"
          >
            <div className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${f.glow} to-transparent blur-2xl transition-opacity group-hover:opacity-150`} />
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
              <f.icon size={22} />
            </div>
            <h3 className="font-display text-base font-bold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{f.desc}</p>
            <span className="mt-4 inline-block text-sm font-medium text-brand-violet opacity-0 transition-opacity group-hover:opacity-100">
              Learn more →
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
