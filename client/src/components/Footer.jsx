import React from "react";
import { Twitter, Linkedin, Github, Youtube, Zap } from "lucide-react";

const columns = [
  { title: "Product", links: ["Features", "How It Works", "Pricing", "Updates"] },
  { title: "Company", links: ["About Us", "Careers", "Blog", "Contact"] },
  { title: "Resources", links: ["Documentation", "Help Center", "Privacy Policy", "Terms of Service"] },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-base-900/60">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
                <Zap size={16} />
              </span>
              <span className="font-display text-lg font-bold">ZOOX AI</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-white/50">
              AI-powered productivity platform designed to help you work smarter and achieve more.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Linkedin, Github, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:border-brand-violet/50 hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-semibold">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-white/50 transition hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/[0.06] pt-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs text-white/40">© 2026 ZOOX AI. All rights reserved.</p>
            <form className="flex w-full max-w-sm gap-2 sm:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50"
              />
              <button className="btn-primary !px-4 !py-2 text-sm">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
