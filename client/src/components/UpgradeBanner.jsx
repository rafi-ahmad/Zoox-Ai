import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Sparkles, Headphones, LineChart, LayoutTemplate, Rocket } from "lucide-react";

const benefits = [
  { icon: Sparkles, label: "Unlimited AI Requests" },
  { icon: Headphones, label: "Priority Support" },
  { icon: LineChart, label: "Advanced Analytics" },
  { icon: LayoutTemplate, label: "Custom Templates" },
];

export default function UpgradeBanner() {
  const navigate = useNavigate();
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-brand-gradient p-6 shadow-glow lg:p-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_30%,rgba(255,255,255,0.2),transparent_45%)]" />

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-4 bottom-0 hidden opacity-90 sm:block"
      >
        <Rocket size={70} className="-rotate-45 text-white" />
      </motion.div>

      <div className="relative flex flex-col items-start justify-between gap-6 sm:pl-20 lg:flex-row lg:items-center">
        <div>
          <h3 className="font-display text-lg font-bold lg:text-xl">
            Unlock Your Full Potential with ZOOX AI Pro 🚀
          </h3>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {benefits.map((b) => (
              <span key={b.label} className="flex items-center gap-1.5 text-xs text-white/85">
                <b.icon size={13} /> {b.label}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => navigate("/billing?section=plans")}
          className="shrink-0 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-base-950 shadow-lg transition hover:-translate-y-0.5"
        >
          Upgrade Now
        </button>
      </div>
    </div>
  );
}
