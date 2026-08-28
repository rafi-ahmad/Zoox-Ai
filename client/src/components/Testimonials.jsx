import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "James Anderson",
    title: "Marketing Manager",
    review: "ZOOX AI has completely transformed the way we work. It's a game-changer.",
    initials: "JA",
  },
  {
    name: "Sophia Martinez",
    title: "CEO, TechFlow",
    review: "The automation features saved us hundreds of hours. Incredible platform!",
    initials: "SM",
  },
  {
    name: "David Kim",
    title: "Product Designer",
    review: "The AI content generation is so natural and high-quality. Highly recommend!",
    initials: "DK",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-violet">Testimonials</p>
        <h2 className="mt-3 font-display text-3xl font-bold lg:text-4xl">Loved by Thousands of Users</h2>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="glass-card p-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold">
                {t.initials}
              </div>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-white/50">{t.title}</p>
              </div>
            </div>
            <div className="mb-3 flex gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} size={13} fill="currentColor" />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-white/65">&ldquo;{t.review}&rdquo;</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
