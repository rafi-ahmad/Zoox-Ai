import React from "react";
import { HardDrive } from "lucide-react";

export default function StorageUsage({ used = 45.6, total = 100 }) {
  const pct = Math.round((used / total) * 100);
  return (
    <div className="glass-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold">Storage Usage</h3>
        <button className="text-xs font-medium text-brand-violet">View Details</button>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06] text-brand-violet">
          <HardDrive size={16} />
        </div>
        <div>
          <p className="text-sm font-bold">
            {used} GB <span className="font-normal text-white/40">/ {total} GB</span>
          </p>
          <p className="text-xs text-white/40">{pct}% Used</p>
        </div>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.08]">
        <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
