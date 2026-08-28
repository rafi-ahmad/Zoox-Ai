import React from "react";

const statusStyles = {
  "In Progress": "bg-blue-500/10 text-blue-400",
  Review: "bg-amber-500/10 text-amber-400",
  Completed: "bg-emerald-500/10 text-emerald-400",
};

const defaultProjects = [
  { name: "Zoox AI Website", progress: 75, tasks: "12/16", due: "May 30", status: "In Progress", color: "bg-brand-violet" },
  { name: "Marketing Campaign", progress: 60, tasks: "8/14", due: "May 28", status: "In Progress", color: "bg-blue-500" },
  { name: "Product Launch", progress: 90, tasks: "18/20", due: "May 25", status: "Review", color: "bg-amber-500" },
  { name: "Data Analysis Report", progress: 40, tasks: "6/15", due: "May 27", status: "In Progress", color: "bg-pink-500" },
  { name: "AI Content Strategy", progress: 100, tasks: "20/20", due: "May 20", status: "Completed", color: "bg-emerald-500" },
];

export default function ProjectsTable({ projects = defaultProjects }) {
  return (
    <div className="glass-card overflow-hidden p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold">Projects Overview</h3>
        <button className="text-xs font-medium text-brand-violet">View All</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/[0.06] text-white/40">
              <th className="pb-3 font-medium">Project Name</th>
              <th className="pb-3 font-medium">Progress</th>
              <th className="pb-3 font-medium">Tasks</th>
              <th className="pb-3 font-medium">Due Date</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.name} className="border-b border-white/[0.04] last:border-0">
                <td className="py-3 pr-4 font-medium text-white/85">{p.name}</td>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/[0.08]">
                      <div className={`h-full rounded-full ${p.color}`} style={{ width: `${p.progress}%` }} />
                    </div>
                    <span className="text-white/50">{p.progress}%</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-white/60">{p.tasks}</td>
                <td className="py-3 pr-4 text-white/60">{p.due}</td>
                <td className="py-3">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyles[p.status]}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
