import React from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Legend } from "recharts";

export default function PerformanceRadar({ data }) {
  return (
    <div className="glass-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold">Performance Summary</h3>
        <span className="text-xs text-white/40">This Month</span>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="75%">
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis dataKey="metric" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} />
            <Radar name="You" dataKey="you" stroke="#a855f7" fill="#a855f7" fillOpacity={0.35} />
            <Radar name="Team Avg." dataKey="team" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} />
            <Legend wrapperStyle={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
