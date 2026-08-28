import React, { useState } from "react";
import { motion } from "framer-motion";
import { PenTool, Copy, Download, Loader2, Sparkles } from "lucide-react";
import AppShell from "../components/AppShell.jsx";

const contentTypes = ["Blog Post", "Social Media", "Email", "Ad Copy", "Product Description"];
const tones = ["Professional", "Casual", "Persuasive", "Friendly", "Bold"];
const languages = ["English", "Spanish", "French", "German", "Bengali"];

export default function AiWriter() {
  const [prompt, setPrompt] = useState("");
  const [contentType, setContentType] = useState(contentTypes[0]);
  const [tone, setTone] = useState(tones[0]);
  const [language, setLanguage] = useState(languages[0]);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const generated = `[${tone} ${contentType} · ${language}]\n\n${prompt}\n\nThis is a placeholder response — wire this panel up to your AI model endpoint (e.g. POST /api/ai/writer) to generate real content here.`;
      setOutput(generated);
      setHistory((h) => [{ prompt, contentType, time: "Just now" }, ...h].slice(0, 6));
      setLoading(false);
    }, 900);
  };

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <PenTool size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">AI Writer</h1>
          <p className="text-sm text-white/50">Generate high-quality written content in seconds.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card space-y-4 p-5 lg:col-span-1">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">Content type</label>
            <select value={contentType} onChange={(e) => setContentType(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm outline-none focus:border-brand-violet/50">
              {contentTypes.map((c) => <option key={c} value={c} className="bg-base-900">{c}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/60">Tone</label>
              <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm outline-none focus:border-brand-violet/50">
                {tones.map((t) => <option key={t} value={t} className="bg-base-900">{t}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/60">Language</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm outline-none focus:border-brand-violet/50">
                {languages.map((l) => <option key={l} value={l} className="bg-base-900">{l}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={6}
              placeholder="Describe what you want to write..."
              className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50"
            />
          </div>
          <button onClick={handleGenerate} disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {loading ? "Generating..." : "Generate Content"}
          </button>

          {history.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-white/50">History</p>
              <div className="space-y-1.5">
                {history.map((h, i) => (
                  <div key={i} className="truncate rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs text-white/50">
                    {h.contentType} — {h.prompt}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card flex flex-col p-5 lg:col-span-2"
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold">Generated Content</h3>
            {output && (
              <div className="flex gap-2">
                <button onClick={() => navigator.clipboard.writeText(output)} className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white">
                  <Copy size={12} /> Copy
                </button>
                <button className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white">
                  <Download size={12} /> Export
                </button>
              </div>
            )}
          </div>
          <div className="flex-1 whitespace-pre-wrap rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm text-white/75">
            {output || <span className="text-white/30">Your generated content will appear here.</span>}
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
