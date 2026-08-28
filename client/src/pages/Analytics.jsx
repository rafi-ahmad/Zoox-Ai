import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { LineChartIcon, FileText, Download, Plus, Loader2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import AppShell from "../components/AppShell.jsx";
import TopToolsDonut from "../components/TopToolsDonut.jsx";
import PerformanceRadar from "../components/PerformanceRadar.jsx";

const usageData = [
  { day: "Mon", requests: 2200 }, { day: "Tue", requests: 2800 }, { day: "Wed", requests: 2450 },
  { day: "Thu", requests: 3100 }, { day: "Fri", requests: 2900 }, { day: "Sat", requests: 1600 }, { day: "Sun", requests: 1400 },
];

const topTools = [
  { name: "AI Writer", value: 32.4, color: "#a855f7" },
  { name: "AI Image Generator", value: 8.7, color: "#3b82f6" },
  { name: "AI Chat Assistant", value: 5.6, color: "#22c55e" },
  { name: "Code Generator", value: 2.0, color: "#f59e0b" },
];

const performance = [
  { metric: "Speed", you: 88, team: 74 }, { metric: "Accuracy", you: 92, team: 81 },
  { metric: "Quality", you: 85, team: 78 }, { metric: "Creativity", you: 79, team: 70 },
  { metric: "Efficiency", you: 90, team: 76 },
];

const reports = [
  { name: "Q2 Analysis", date: "May 25, 2026", size: "1.2 MB" },
  { name: "Monthly Productivity Report", date: "May 1, 2026", size: "860 KB" },
  { name: "Content Performance Review", date: "Apr 18, 2026", size: "2.1 MB" },
  { name: "Team Usage Breakdown", date: "Apr 2, 2026", size: "540 KB" },
];

export default function Analytics() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "analytics";
  const [generating, setGenerating] = useState(false);
  const [list, setList] = useState(reports);

  const generateReport = () => {
    setGenerating(true);
    setTimeout(() => {
      setList((l) => [{ name: `Report — ${new Date().toLocaleDateString()}`, date: "Just now", size: "—" }, ...l]);
      setGenerating(false);
    }, 1200);
  };

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <LineChartIcon size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">Analytics</h1>
          <p className="text-sm text-white/50">Deep-dive into usage, productivity trends and tool performance.</p>
        </div>
      </div>

      <div className="mt-6 flex w-fit gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1">
        {[
          { key: "analytics", label: "Analytics" },
          { key: "reports", label: "Reports" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setParams({ tab: t.key })}
            className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
              tab === t.key ? "bg-brand-gradient text-white" : "text-white/50 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "analytics" ? (
        <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-5 xl:col-span-2">
            <h3 className="mb-4 font-display text-sm font-bold">Weekly AI Requests</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={usageData} margin={{ left: -20, right: 10, top: 10 }}>
                  <defs>
                    <linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#12121f", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }} />
                  <Area type="monotone" dataKey="requests" stroke="#a855f7" strokeWidth={2} fill="url(#analyticsGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
          <TopToolsDonut data={topTools} />
          <div className="xl:col-span-3">
            <PerformanceRadar data={performance} />
          </div>
        </div>
      ) : (
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold">Generated Reports</h3>
            <button onClick={generateReport} disabled={generating} className="btn-primary !px-4 !py-2.5 text-xs">
              {generating ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
              {generating ? "Generating..." : "Generate Report"}
            </button>
          </div>
          <div className="glass-card divide-y divide-white/[0.05]">
            {list.map((r, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-brand-violet">
                  <FileText size={15} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white/85">{r.name}</p>
                  <p className="text-xs text-white/40">{r.date} · {r.size}</p>
                </div>
                <button className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white">
                  <Download size={12} /> Download
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}
