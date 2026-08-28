import React, { useState } from "react";
import { motion } from "framer-motion";
import { Workflow, Zap, Sparkles, CheckCircle2, ArrowRight, Plus, Power } from "lucide-react";
import AppShell from "../components/AppShell.jsx";

const triggers = ["New email received", "File uploaded", "Form submitted", "Schedule (daily)"];
const actions = ["Send Slack message", "Create task", "Save to Drive", "Send email"];
const aiSteps = ["Summarize content", "Generate content", "Classify sentiment", "Extract data"];
const results = ["Post to channel", "Update spreadsheet", "Notify team", "Save report"];

const existingWorkflows = [
  { name: "New lead → Slack + AI summary", trigger: "Form submitted", active: true, runs: 128 },
  { name: "Daily report generator", trigger: "Schedule (daily)", active: true, runs: 64 },
  { name: "Support email triage", trigger: "New email received", active: false, runs: 342 },
];

function StepPicker({ label, options, value, onChange, icon: Icon, color }) {
  return (
    <div className="glass-card flex-1 p-4">
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${color}`}>
        <Icon size={16} />
      </div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-white/40">{label}</p>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-xs outline-none focus:border-brand-violet/50">
        {options.map((o) => <option key={o} value={o} className="bg-base-900">{o}</option>)}
      </select>
    </div>
  );
}

export default function Workflows() {
  const [trigger, setTrigger] = useState(triggers[0]);
  const [action, setAction] = useState(actions[0]);
  const [ai, setAi] = useState(aiSteps[0]);
  const [result, setResult] = useState(results[0]);
  const [workflows, setWorkflows] = useState(existingWorkflows);
  const [saved, setSaved] = useState(false);

  const toggle = (i) => setWorkflows((w) => w.map((wf, idx) => (idx === i ? { ...wf, active: !wf.active } : wf)));

  const saveWorkflow = () => {
    setWorkflows((w) => [{ name: `${trigger} → ${result}`, trigger, active: true, runs: 0 }, ...w]);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <Workflow size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">Workflows</h1>
          <p className="text-sm text-white/50">Build Trigger → Action → AI Processing → Result automations.</p>
        </div>
      </div>

      <div className="glass-card mt-6 p-5">
        <h3 className="mb-4 font-display text-sm font-bold">Build a new workflow</h3>
        <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
          <StepPicker label="Trigger" options={triggers} value={trigger} onChange={setTrigger} icon={Zap} color="bg-blue-500/15 text-blue-400" />
          <ArrowRight size={16} className="mx-auto hidden shrink-0 text-white/20 lg:block" />
          <StepPicker label="Action" options={actions} value={action} onChange={setAction} icon={Workflow} color="bg-amber-500/15 text-amber-400" />
          <ArrowRight size={16} className="mx-auto hidden shrink-0 text-white/20 lg:block" />
          <StepPicker label="AI Processing" options={aiSteps} value={ai} onChange={setAi} icon={Sparkles} color="bg-brand-violet/15 text-brand-violet" />
          <ArrowRight size={16} className="mx-auto hidden shrink-0 text-white/20 lg:block" />
          <StepPicker label="Result" options={results} value={result} onChange={setResult} icon={CheckCircle2} color="bg-emerald-500/15 text-emerald-400" />
        </div>
        <button onClick={saveWorkflow} className="btn-primary mt-5 w-full sm:w-auto">
          {saved ? <CheckCircle2 size={16} /> : <Plus size={16} />}
          {saved ? "Workflow Saved!" : "Save Workflow"}
        </button>
      </div>

      <div className="mt-6">
        <h3 className="mb-3 font-display text-sm font-bold">Active Workflows</h3>
        <div className="glass-card divide-y divide-white/[0.05]">
          {workflows.map((wf, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-4 px-5 py-4">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${wf.active ? "bg-emerald-500/15 text-emerald-400" : "bg-white/[0.06] text-white/30"}`}>
                <Workflow size={15} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white/85">{wf.name}</p>
                <p className="text-xs text-white/40">Trigger: {wf.trigger} · {wf.runs} runs</p>
              </div>
              <button
                onClick={() => toggle(i)}
                className={`flex h-6 w-11 shrink-0 items-center rounded-full p-1 transition ${wf.active ? "bg-brand-gradient" : "bg-white/10"}`}
              >
                <motion.span layout className="h-4 w-4 rounded-full bg-white" animate={{ x: wf.active ? 20 : 0 }} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
