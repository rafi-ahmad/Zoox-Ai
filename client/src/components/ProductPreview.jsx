import React from "react";
import { motion } from "framer-motion";
import { PenTool, BarChart2, Bot, Plug } from "lucide-react";

const floatingCards = [
  { icon: PenTool, title: "AI Writer", pos: "left-0 top-6", delay: 0 },
  { icon: BarChart2, title: "Analytics", pos: "left-0 bottom-10", delay: 0.4 },
  { icon: Bot, title: "Automation", pos: "right-0 top-10", delay: 0.2 },
  { icon: Plug, title: "Integrations", pos: "right-0 bottom-6", delay: 0.6 },
];

export default function ProductPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-violet">Product Preview</p>
        <h2 className="mt-3 font-display text-3xl font-bold lg:text-4xl">See ZOOX AI in Action</h2>
      </div>

      <div className="relative mx-auto mt-16 max-w-3xl">
        {floatingCards.map((c) => (
          <motion.div
            key={c.title}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: c.delay, ease: "easeInOut" }}
            className={`glass-card absolute hidden w-36 p-3 lg:block ${c.pos}`}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <c.icon size={14} className="text-brand-violet" /> {c.title}
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card mx-auto p-5"
        >
          <div className="mb-4 flex items-center justify-between text-sm font-semibold">
            <span className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-gradient text-[10px] font-bold">Z</span>
              Overview
            </span>
            <div className="h-6 w-6 rounded-full bg-brand-gradient" />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[
              ["1,245", "Total Tasks"],
              ["942", "Completed"],
              ["303", "In Progress"],
              ["88%", "Productivity"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 text-center">
                <p className="text-base font-bold">{v}</p>
                <p className="text-[10px] text-white/50">{l}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 h-28 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
            <svg viewBox="0 0 300 70" className="h-full w-full">
              <polyline
                fill="none"
                stroke="url(#previewLine)"
                strokeWidth="2.5"
                strokeLinecap="round"
                points="0,55 30,45 60,50 90,25 120,35 150,15 180,30 210,10 240,22 270,8 300,20"
              />
              <defs>
                <linearGradient id="previewLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
