import React from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Play, Star, Sparkles, TrendingUp, Zap, Bot } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-36 lg:pt-44">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-brand-purple/20 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white/70"
          >
            <Sparkles size={14} className="text-brand-violet" />
            New — Introducing ZOOX AI 2.0
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display text-5xl font-extrabold leading-[1.08] tracking-tight lg:text-6xl"
          >
            AI-Powered Productivity.
            <br />
            <span className="text-gradient">Reimagined.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-lg text-lg text-white/60"
          >
            Automate tasks, generate content, analyze data, and boost
            productivity like never before — all from one intelligent
            workspace.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button onClick={() => navigate("/register")} className="btn-primary">
              Get Started Free
            </button>
            <button className="btn-secondary">
              <Play size={16} /> Watch Demo
            </button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {["F", "S", "D", "K"].map((letter, i) => (
                <div
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-base-950 bg-brand-gradient text-xs font-bold"
                >
                  {letter}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" />
                ))}
              </div>
              <p className="text-xs text-white/50">4.9/5 from 10,000+ users</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[40px] bg-brand-purple/10 blur-3xl" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass-card relative mx-auto max-w-md p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-gradient text-[10px] font-bold">Z</span>
                Zoox AI Dashboard
              </div>
              <div className="h-7 w-7 rounded-full bg-brand-gradient" />
            </div>

            <p className="text-sm text-white/60">Welcome back, Rafi 👋</p>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                ["1,245", "Total Tasks"],
                ["942", "Completed"],
                ["303", "In Progress"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                  <p className="text-lg font-bold">{value}</p>
                  <p className="text-[10px] text-white/50">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 h-24 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
              <svg viewBox="0 0 200 60" className="h-full w-full">
                <polyline
                  fill="none"
                  stroke="url(#heroLine)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  points="0,45 25,35 50,42 75,20 100,30 125,12 150,25 175,8 200,18"
                />
                <defs>
                  <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            className="glass-card absolute -left-6 top-6 hidden w-40 p-3 sm:block"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <Zap size={14} className="text-brand-violet" /> AI Writer
            </div>
            <p className="mt-1 text-[10px] text-white/50">Generate content in seconds</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="glass-card absolute -right-8 top-1/3 hidden w-44 p-3 sm:block"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <TrendingUp size={14} className="text-emerald-400" /> Growth +24.5%
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute -bottom-8 -right-4 hidden h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow sm:flex"
          >
            <Bot size={26} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
