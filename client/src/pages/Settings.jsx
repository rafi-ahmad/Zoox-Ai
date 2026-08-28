import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, User, Shield, Bell, Palette, HelpCircle, Check, Mail, MessageCircle, BookOpen } from "lucide-react";
import AppShell from "../components/AppShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const tabs = [
  { key: "profile", label: "Profile", icon: User },
  { key: "security", label: "Security", icon: Shield },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "appearance", label: "Appearance", icon: Palette },
  { key: "help", label: "Help & Support", icon: HelpCircle },
];

function Toggle({ checked, onChange }) {
  return (
    <button onClick={onChange} className={`flex h-6 w-11 items-center rounded-full p-1 transition ${checked ? "bg-brand-gradient" : "bg-white/10"}`}>
      <motion.span layout className="h-4 w-4 rounded-full bg-white" animate={{ x: checked ? 20 : 0 }} />
    </button>
  );
}

export default function Settings() {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "profile";
  const [saved, setSaved] = useState(false);
  const [notifPrefs, setNotifPrefs] = useState({
    productUpdates: true, aiCompletions: true, teamActivity: true, weeklyDigest: false, marketing: false,
  });
  const [accent, setAccent] = useState("violet");

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <SettingsIcon size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">Settings</h1>
          <p className="text-sm text-white/50">Update your profile, security, notifications and appearance.</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-6 lg:flex-row">
        <div className="flex gap-1 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-1 lg:w-56 lg:flex-col lg:overflow-visible">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setParams({ tab: t.key })}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2.5 text-left text-xs font-medium transition lg:w-full ${
                tab === t.key ? "bg-brand-gradient text-white" : "text-white/50 hover:text-white"
              }`}
            >
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1">
          {tab === "profile" && (
            <div className="glass-card space-y-4 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-gradient text-xl font-bold">
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
                <button className="btn-secondary text-xs">Change Photo</button>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/60">Full name</label>
                  <input defaultValue={user?.name} className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none focus:border-brand-violet/50" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/60">Email</label>
                  <input defaultValue={user?.email} className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none focus:border-brand-violet/50" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/60">Job title</label>
                  <input placeholder="Product Manager" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/60">Time zone</label>
                  <input placeholder="GMT+6 (Dhaka)" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
                </div>
              </div>
              <button onClick={save} className="btn-primary">{saved ? <Check size={16} /> : null} {saved ? "Saved!" : "Save Changes"}</button>
            </div>
          )}

          {tab === "security" && (
            <div className="glass-card space-y-4 p-6">
              <h3 className="text-sm font-semibold">Change Password</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input type="password" placeholder="Current password" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
                <div />
                <input type="password" placeholder="New password" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
                <input type="password" placeholder="Confirm new password" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
              </div>
              <button onClick={save} className="btn-primary">{saved ? "Updated!" : "Update Password"}</button>

              <div className="border-t border-white/[0.06] pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">Two-Factor Authentication</p>
                    <p className="text-xs text-white/50">Add an extra layer of security to your account.</p>
                  </div>
                  <Toggle checked={false} onChange={() => {}} />
                </div>
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div className="glass-card space-y-4 p-6">
              {[
                ["productUpdates", "Product updates", "New features and improvements"],
                ["aiCompletions", "AI task completions", "When a generation or analysis finishes"],
                ["teamActivity", "Team activity", "Comments, mentions and project updates"],
                ["weeklyDigest", "Weekly digest", "A summary of your workspace each Monday"],
                ["marketing", "Marketing emails", "Tips, offers and product news"],
              ].map(([key, label, desc]) => (
                <div key={key} className="flex items-center justify-between border-b border-white/[0.05] pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-xs text-white/50">{desc}</p>
                  </div>
                  <Toggle checked={notifPrefs[key]} onChange={() => setNotifPrefs((p) => ({ ...p, [key]: !p[key] }))} />
                </div>
              ))}
            </div>
          )}

          {tab === "appearance" && (
            <div className="glass-card space-y-5 p-6">
              <div>
                <p className="mb-3 text-sm font-medium">Accent color</p>
                <div className="flex gap-3">
                  {[
                    ["violet", "bg-brand-violet"],
                    ["blue", "bg-brand-blue"],
                    ["emerald", "bg-emerald-500"],
                    ["amber", "bg-amber-500"],
                  ].map(([key, cls]) => (
                    <button
                      key={key}
                      onClick={() => setAccent(key)}
                      className={`h-9 w-9 rounded-full ${cls} transition ${accent === key ? "ring-2 ring-white ring-offset-2 ring-offset-base-900" : ""}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
                <div>
                  <p className="text-sm font-medium">Dark mode</p>
                  <p className="text-xs text-white/50">ZOOX AI is designed for dark mode.</p>
                </div>
                <Toggle checked={true} onChange={() => {}} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Reduced motion</p>
                  <p className="text-xs text-white/50">Minimize animations across the app.</p>
                </div>
                <Toggle checked={false} onChange={() => {}} />
              </div>
            </div>
          )}

          {tab === "help" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { icon: BookOpen, title: "Documentation", desc: "Guides and API reference for every ZOOX AI tool." },
                { icon: MessageCircle, title: "Live Chat", desc: "Chat with our support team, average reply under 5 min." },
                { icon: Mail, title: "Email Support", desc: "support@zoox.ai — we reply within 24 hours." },
                { icon: HelpCircle, title: "FAQ", desc: "Answers to the most common ZOOX AI questions." },
              ].map((h) => (
                <div key={h.title} className="glass-card p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06] text-brand-violet">
                    <h.icon size={17} />
                  </div>
                  <h3 className="text-sm font-semibold">{h.title}</h3>
                  <p className="mt-1 text-xs text-white/50">{h.desc}</p>
                  <button className="mt-3 text-xs font-medium text-brand-violet">Open →</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
