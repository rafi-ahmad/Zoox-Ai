import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function useCountUp(target, duration = 1000) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(target * progress);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return value;
}

export default function StatCard({ icon: Icon, label, value, change, format, sparkline, colorFrom }) {
  const animated = useCountUp(value);
  const display = format ? format(animated) : Math.round(animated).toLocaleString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card relative overflow-hidden p-5"
    >
      <div className={`pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full ${colorFrom} blur-2xl`} />
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06]">
          <Icon size={16} className="text-brand-violet" />
        </div>
        <span className="flex items-center gap-0.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
          <ArrowUpRight size={11} /> {change}%
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold tabular-nums">{display}</p>
      <p className="mt-1 text-xs text-white/50">{label}</p>
      {sparkline && (
        <svg viewBox="0 0 100 24" className="mt-3 h-6 w-full">
          <polyline
            fill="none"
            stroke="url(#sparkGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            points={sparkline}
          />
          <defs>
            <linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </motion.div>
  );
}
