import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Play, Rocket } from "lucide-react";

export default function CTA() {
  const navigate = useNavigate();
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-brand-gradient p-10 text-center shadow-glow lg:p-16"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_45%)]" />

        <motion.div
          animate={{ y: [0, -16, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-6 bottom-0 hidden h-40 w-40 items-center justify-center sm:flex"
        >
          <Rocket size={90} className="rotate-45 text-white/90 drop-shadow-2xl" />
        </motion.div>

        <h2 className="relative font-display text-3xl font-bold lg:text-4xl">
          Ready to Boost Your Productivity?
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-white/85">
          Join thousands of users and experience the power of AI.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => navigate("/register")}
            className="rounded-xl bg-white px-6 py-3 font-semibold text-base-950 shadow-lg transition hover:-translate-y-0.5"
          >
            Get Started Free
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
            <Play size={16} /> Watch Demo
          </button>
        </div>
      </motion.div>
    </section>
  );
}
