import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Plug, Key, Plus, Copy, Eye, EyeOff, Trash2, CheckCircle2 } from "lucide-react";
import AppShell from "../components/AppShell.jsx";

const integrations = [
  { name: "Google Workspace", desc: "Sync docs, sheets and calendar events.", connected: true, color: "bg-blue-500/15 text-blue-400" },
  { name: "Slack", desc: "Send notifications and AI results to channels.", connected: true, color: "bg-purple-500/15 text-purple-400" },
  { name: "Notion", desc: "Push generated content straight to your workspace.", connected: false, color: "bg-white/10 text-white/70" },
  { name: "GitHub", desc: "Trigger workflows from commits and PRs.", connected: false, color: "bg-white/10 text-white/70" },
  { name: "Discord", desc: "Post automation results to your server.", connected: false, color: "bg-indigo-500/15 text-indigo-400" },
  { name: "Microsoft 365", desc: "Connect Outlook, Teams and OneDrive.", connected: false, color: "bg-sky-500/15 text-sky-400" },
];

const initialKeys = [
  { name: "Production", key: "zoox_sk_live_4f8a2c9e1b3d7f6a", created: "Apr 2, 2026" },
  { name: "Development", key: "zoox_sk_test_9c1b3d7f6a4f8a2e", created: "Mar 18, 2026" },
];

export default function Integrations() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "integrations";
  const [items, setItems] = useState(integrations);
  const [keys, setKeys] = useState(initialKeys);
  const [visible, setVisible] = useState({});
  const [copiedIdx, setCopiedIdx] = useState(null);

  const toggleConnect = (i) => setItems((it) => it.map((x, idx) => (idx === i ? { ...x, connected: !x.connected } : x)));
  const toggleVisible = (i) => setVisible((v) => ({ ...v, [i]: !v[i] }));
  const copyKey = (i, key) => {
    navigator.clipboard.writeText(key);
    setCopiedIdx(i);
    setTimeout(() => setCopiedIdx(null), 1500);
  };
  const createKey = () => {
    const rand = Math.random().toString(36).slice(2, 18);
    setKeys((k) => [{ name: `Key ${k.length + 1}`, key: `zoox_sk_live_${rand}`, created: "Just now" }, ...k]);
  };
  const revokeKey = (i) => setKeys((k) => k.filter((_, idx) => idx !== i));

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <Plug size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">Integrations</h1>
          <p className="text-sm text-white/50">Connect ZOOX AI to the tools your team already uses.</p>
        </div>
      </div>

      <div className="mt-6 flex w-fit gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1">
        {[{ key: "integrations", label: "Integrations" }, { key: "api-keys", label: "API Keys" }].map((t) => (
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

      {tab === "integrations" ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.div key={it.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-5">
              <div className="flex items-start justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${it.color}`}>
                  <Plug size={16} />
                </div>
                {it.connected && (
                  <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-400">
                    <CheckCircle2 size={10} /> Connected
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-sm font-semibold">{it.name}</h3>
              <p className="mt-1 text-xs text-white/50">{it.desc}</p>
              <button
                onClick={() => toggleConnect(i)}
                className={`mt-4 w-full rounded-lg py-2 text-xs font-medium transition ${
                  it.connected ? "border border-white/10 text-white/60 hover:text-white" : "bg-brand-gradient text-white"
                }`}
              >
                {it.connected ? "Disconnect" : "Connect"}
              </button>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold">Your API Keys</h3>
            <button onClick={createKey} className="btn-primary !px-4 !py-2.5 text-xs">
              <Plus size={14} /> Create Key
            </button>
          </div>
          <div className="glass-card divide-y divide-white/[0.05]">
            {keys.map((k, i) => (
              <div key={i} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-brand-violet">
                  <Key size={15} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-white/85">{k.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-white/40">
                    {visible[i] ? k.key : `${k.key.slice(0, 12)}${"•".repeat(12)}`}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/30">Created {k.created}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => toggleVisible(i)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/50 hover:text-white">
                    {visible[i] ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                  <button onClick={() => copyKey(i, k.key)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/50 hover:text-white">
                    {copiedIdx === i ? <CheckCircle2 size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  </button>
                  <button onClick={() => revokeKey(i)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-red-400/70 hover:text-red-400">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}
