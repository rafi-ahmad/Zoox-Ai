import React, { useState } from "react";
import { motion } from "framer-motion";
import { BarChart2, Upload, FileSpreadsheet, Download, Loader2, Sparkles, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import AppShell from "../components/AppShell.jsx";

const sampleData = [
  { month: "Jan", revenue: 4200 }, { month: "Feb", revenue: 3800 }, { month: "Mar", revenue: 5100 },
  { month: "Apr", revenue: 4700 }, { month: "May", revenue: 6200 }, { month: "Jun", revenue: 7100 },
];

const insights = [
  { label: "Revenue Growth", value: "+34.2%", trend: "up" },
  { label: "Avg. Order Value", value: "$128.40", trend: "up" },
  { label: "Churn Rate", value: "-2.1%", trend: "down" },
];

export default function AiAnalyzer() {
  const [fileName, setFileName] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setAnalyzing(true);
    setAnalyzed(false);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 1300);
  };

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <BarChart2 size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">AI Analyzer</h1>
          <p className="text-sm text-white/50">Upload data and let ZOOX AI surface insights and reports.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card space-y-4 p-5">
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-8 text-center transition hover:border-brand-violet/40">
            <Upload size={22} className="text-brand-violet" />
            <p className="text-xs font-medium text-white/70">Click to upload CSV, XLSX or JSON</p>
            <p className="text-[11px] text-white/35">or drag and drop</p>
            <input type="file" accept=".csv,.xlsx,.json" className="hidden" onChange={handleUpload} />
          </label>

          {fileName && (
            <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs">
              <FileSpreadsheet size={14} className="text-brand-violet" />
              <span className="truncate text-white/70">{fileName}</span>
              {analyzing && <Loader2 size={12} className="ml-auto animate-spin text-white/40" />}
            </div>
          )}

          <button
            onClick={() => {
              setFileName("sample-revenue-data.csv");
              setAnalyzing(true);
              setTimeout(() => { setAnalyzing(false); setAnalyzed(true); }, 1000);
            }}
            className="btn-secondary w-full text-xs"
          >
            <Sparkles size={14} /> Try with sample data
          </button>

          {analyzed && (
            <div>
              <p className="mb-2 text-xs font-medium text-white/50">Quick Insights</p>
              <div className="space-y-2">
                {insights.map((i) => (
                  <div key={i.label} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs">
                    <span className="text-white/60">{i.label}</span>
                    <span className={`flex items-center gap-1 font-semibold ${i.trend === "up" ? "text-emerald-400" : "text-red-400"}`}>
                      {i.trend === "up" ? <TrendingUp size={11} /> : <TrendingDown size={11} />} {i.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-2">
          <div className="glass-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold">
                {analyzed ? "Revenue Analysis" : "Chart preview"}
              </h3>
              {analyzed && (
                <button className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white">
                  <Download size={12} /> Export Report
                </button>
              )}
            </div>

            {!fileName ? (
              <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-white/10 text-sm text-white/30">
                Upload a file to generate a chart and AI insights.
              </div>
            ) : analyzing ? (
              <div className="flex h-72 items-center justify-center gap-2 text-sm text-white/40">
                <Loader2 size={16} className="animate-spin" /> Analyzing your data...
              </div>
            ) : (
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sampleData} margin={{ left: -20, right: 10, top: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#12121f", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }} />
                    <Bar dataKey="revenue" fill="#a855f7" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {analyzed && (
            <div className="glass-card mt-6 p-5">
              <h3 className="mb-2 font-display text-sm font-bold">AI Summary</h3>
              <p className="text-sm leading-relaxed text-white/60">
                Revenue trended upward across the period with a notable acceleration in May and June. This
                panel is wired to accept a real file — connect it to your analysis endpoint (POST
                /api/ai/analyze) to replace this sample chart and summary with insights generated from the
                uploaded dataset.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </AppShell>
  );
}
