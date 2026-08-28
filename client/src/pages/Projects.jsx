import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FolderKanban, Plus, Users, Calendar, MoreVertical, LayoutTemplate, X } from "lucide-react";
import AppShell from "../components/AppShell.jsx";

const allProjects = [
  { name: "Zoox AI Website", progress: 75, tasks: "12/16", due: "May 30", status: "In Progress", team: ["R", "S", "D"], mine: true, shared: false },
  { name: "Marketing Campaign", progress: 60, tasks: "8/14", due: "May 28", status: "In Progress", team: ["S", "J"], mine: true, shared: false },
  { name: "Product Launch", progress: 90, tasks: "18/20", due: "May 25", status: "Review", team: ["D", "R", "S", "J"], mine: false, shared: true },
  { name: "Data Analysis Report", progress: 40, tasks: "6/15", due: "May 27", status: "In Progress", team: ["R"], mine: true, shared: false },
  { name: "AI Content Strategy", progress: 100, tasks: "20/20", due: "May 20", status: "Completed", team: ["S", "D"], mine: false, shared: true },
];

const templates = [
  { name: "Marketing Sprint", desc: "4-week campaign planning board." },
  { name: "Content Calendar", desc: "Editorial calendar with AI Writer hooks." },
  { name: "Product Launch Plan", desc: "Cross-functional launch checklist." },
  { name: "Data Analysis Workspace", desc: "Upload, analyze, report — pre-wired." },
  { name: "Dev Sprint Board", desc: "Backlog, in progress, review, done." },
  { name: "Onboarding Flow", desc: "New hire tasks and resources." },
];

const statusStyles = {
  "In Progress": "bg-blue-500/10 text-blue-400",
  Review: "bg-amber-500/10 text-amber-400",
  Completed: "bg-emerald-500/10 text-emerald-400",
};

function NewProjectModal({ onClose }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="glass-card w-full max-w-md p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-base font-bold">New Project</h3>
          <button onClick={onClose} className="text-white/40 hover:text-white"><X size={16} /></button>
        </div>
        <div className="space-y-3">
          <input placeholder="Project name" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
          <textarea placeholder="Description (optional)" rows={3} className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
          <input type="date" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white/70 outline-none focus:border-brand-violet/50" />
        </div>
        <button onClick={onClose} className="btn-primary mt-5 w-full">Create Project</button>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const view = params.get("view") || "all";
  const [showModal, setShowModal] = useState(false);

  const tabs = [
    { key: "all", label: "All Projects" },
    { key: "my", label: "My Projects" },
    { key: "shared", label: "Shared with Me" },
    { key: "templates", label: "Templates" },
  ];

  const filtered = allProjects.filter((p) => {
    if (view === "my") return p.mine;
    if (view === "shared") return p.shared;
    return true;
  });

  return (
    <AppShell>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
            <FolderKanban size={20} />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold">Projects</h1>
            <p className="text-sm text-white/50">Track every project, task and deadline in one place.</p>
          </div>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary !px-4 !py-2.5 text-xs">
          <Plus size={14} /> New Project
        </button>
      </div>

      <div className="mt-6 flex gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1 sm:w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setParams({ view: t.key })}
            className={`flex-1 rounded-lg px-4 py-2 text-xs font-medium transition sm:flex-none ${
              view === t.key ? "bg-brand-gradient text-white" : "text-white/50 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {view === "templates" ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((t) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06] text-brand-violet">
                <LayoutTemplate size={18} />
              </div>
              <h3 className="text-sm font-semibold">{t.name}</h3>
              <p className="mt-1 text-xs text-white/50">{t.desc}</p>
              <button className="btn-secondary mt-4 w-full !py-2 text-xs">Use Template</button>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-5"
            >
              <div className="mb-3 flex items-start justify-between">
                <h3 className="text-sm font-semibold">{p.name}</h3>
                <button className="text-white/30 hover:text-white"><MoreVertical size={14} /></button>
              </div>
              <span className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyles[p.status]}`}>{p.status}</span>

              <div className="mt-4">
                <div className="mb-1 flex items-center justify-between text-[11px] text-white/50">
                  <span>Progress</span>
                  <span>{p.progress}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${p.progress}%` }} />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-white/50">
                <span className="flex items-center gap-1"><Calendar size={12} /> {p.due}</span>
                <span>{p.tasks} tasks</span>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                <div className="flex -space-x-2">
                  {p.team.map((t, idx) => (
                    <div key={idx} className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-base-900 bg-brand-gradient text-[9px] font-bold">
                      {t}
                    </div>
                  ))}
                </div>
                <Users size={13} className="text-white/30" />
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>{showModal && <NewProjectModal onClose={() => setShowModal(false)} />}</AnimatePresence>
    </AppShell>
  );
}
