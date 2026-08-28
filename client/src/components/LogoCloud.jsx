import React from "react";
import { motion } from "framer-motion";

const companies = ["Google", "Microsoft", "Amazon", "Spotify", "Dropbox", "Notion", "Slack"];

export default function LogoCloud() {
  return (
    <section className="border-y border-white/[0.05] bg-white/[0.015] py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="mb-6 text-center text-xs uppercase tracking-widest text-white/40">
          Trusted by leading companies
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4"
        >
          {companies.map((c) => (
            <span key={c} className="text-lg font-semibold text-white/30 transition hover:text-white/60">
              {c}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
