import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Do I need a credit card to start?",
    a: "No. You can create a free ZOOX AI account and explore the dashboard, AI Writer, and Chat Assistant with no card required.",
  },
  {
    q: "Can I connect my existing tools?",
    a: "Yes — ZOOX AI integrates with Google Workspace, Slack, Notion, GitHub, Discord, and Microsoft services from the Integrations page.",
  },
  {
    q: "What happens when I hit my plan limits?",
    a: "We'll notify you before you run out of AI requests, and you can upgrade to Pro at any time from Billing for unlimited usage.",
  },
  {
    q: "Is my data secure?",
    a: "All data is encrypted in transit and at rest, and every AI workspace is isolated per account with enterprise-grade access controls.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-violet">FAQ</p>
        <h2 className="mt-3 font-display text-3xl font-bold lg:text-4xl">Frequently Asked Questions</h2>
      </div>

      <div className="mt-12 space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="glass-card overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold"
            >
              {f.q}
              <ChevronDown
                size={16}
                className={`shrink-0 text-white/50 transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 text-sm leading-relaxed text-white/55">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
