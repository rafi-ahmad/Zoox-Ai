import React from "react";
import { motion } from "framer-motion";
import { PenTool, Image as ImageIcon, Code, FileText, Mic } from "lucide-react";

const iconMap = { writer: PenTool, image: ImageIcon, code: Code, report: FileText, voice: Mic };

export default function RecentActivity({ items }) {
  return (
    <div className="glass-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold">Recent Activity</h3>
        <button className="text-xs font-medium text-brand-violet">View All</button>
      </div>

      <div className="space-y-1">
        {items.map((a, i) => {
          const Icon = iconMap[a.icon] || FileText;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-white/[0.03]"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-brand-violet">
                <Icon size={14} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-white/85">{a.text}</p>
                <p className="text-[11px] text-white/40">{a.tool}</p>
              </div>
              <span className="shrink-0 text-[11px] text-white/35">{a.time}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
