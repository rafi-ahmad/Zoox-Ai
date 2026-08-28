import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code, Copy, Download, Loader2, Sparkles, Terminal } from "lucide-react";
import AppShell from "../components/AppShell.jsx";

const languages = ["JavaScript", "Python", "TypeScript", "Java", "Go", "SQL"];

const snippetFor = (language, prompt) => {
  const comment = { JavaScript: "//", Python: "#", TypeScript: "//", Java: "//", Go: "//", SQL: "--" }[language];
  return `${comment} ${prompt || "Generated snippet"}\n${comment} Language: ${language}\n\nfunction handleRequest(input) {\n  // TODO: implement "${prompt || "your logic"}"\n  return input;\n}\n`;
};

export default function CodeGenerator() {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState(languages[0]);
  const [output, setOutput] = useState("");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setOutput(snippetFor(language, prompt));
      setExplanation(
        `This ${language} snippet sets up a function scaffold for "${prompt}". Connect this panel to your AI model endpoint (POST /api/ai/code) to generate real, runnable code with proper logic, error handling and tests.`
      );
      setHistory((h) => [{ prompt, language }, ...h].slice(0, 6));
      setLoading(false);
    }, 900);
  };

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <Code size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">Code Generator</h1>
          <p className="text-sm text-white/50">Describe what you need and generate ready-to-use code.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card space-y-4 p-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">Language</label>
            <div className="flex flex-wrap gap-2">
              {languages.map((l) => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    language === l ? "bg-brand-gradient text-white" : "border border-white/10 text-white/50 hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={6}
              placeholder="e.g. a function that debounces API calls"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50"
            />
          </div>
          <button onClick={handleGenerate} disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {loading ? "Generating..." : "Generate Code"}
          </button>

          {history.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-white/50">History</p>
              <div className="space-y-1.5">
                {history.map((h, i) => (
                  <div key={i} className="truncate rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs text-white/50">
                    {h.language} — {h.prompt}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-4 lg:col-span-2">
          <div className="glass-card flex flex-col p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold">
                <Terminal size={14} className="text-brand-violet" /> Code Output
              </h3>
              {output && (
                <div className="flex gap-2">
                  <button onClick={() => navigator.clipboard.writeText(output)} className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white">
                    <Copy size={12} /> Copy
                  </button>
                  <button className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white">
                    <Download size={12} /> Download
                  </button>
                </div>
              )}
            </div>
            <pre className="min-h-[220px] flex-1 overflow-x-auto whitespace-pre rounded-xl border border-white/[0.06] bg-black/40 p-4 font-mono text-xs text-emerald-300">
              {output || <span className="text-white/30">Your generated code will appear here.</span>}
            </pre>
          </div>

          {explanation && (
            <div className="glass-card p-5">
              <h3 className="mb-2 font-display text-sm font-bold">Explanation</h3>
              <p className="text-sm leading-relaxed text-white/60">{explanation}</p>
            </div>
          )}
        </motion.div>
      </div>
    </AppShell>
  );
}
