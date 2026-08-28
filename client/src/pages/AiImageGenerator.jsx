import React, { useState } from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, Loader2, Sparkles, Download } from "lucide-react";
import AppShell from "../components/AppShell.jsx";

const styles = ["Photorealistic", "Digital Art", "3D Render", "Anime", "Watercolor", "Cyberpunk"];
const ratios = ["1:1", "16:9", "9:16", "4:3"];

export default function AiImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState(styles[0]);
  const [ratio, setRatio] = useState(ratios[0]);
  const [loading, setLoading] = useState(false);
  const [gallery, setGallery] = useState([]);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setGallery((g) => [{ prompt, style, ratio, id: Date.now() }, ...g].slice(0, 8));
      setLoading(false);
    }, 1100);
  };

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <ImageIcon size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">AI Image Generator</h1>
          <p className="text-sm text-white/50">Turn text prompts into stunning visuals.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card space-y-4 p-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              placeholder="A futuristic city skyline at sunset..."
              className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">Style</label>
            <div className="flex flex-wrap gap-2">
              {styles.map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    style === s ? "bg-brand-gradient text-white" : "border border-white/10 text-white/50 hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">Aspect ratio</label>
            <div className="flex gap-2">
              {ratios.map((r) => (
                <button
                  key={r}
                  onClick={() => setRatio(r)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    ratio === r ? "bg-brand-gradient text-white" : "border border-white/10 text-white/50 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <button onClick={handleGenerate} disabled={loading} className="btn-primary w-full">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {loading ? "Generating..." : "Generate Image"}
          </button>
        </div>

        <div className="lg:col-span-2">
          <div className="glass-card p-5">
            <h3 className="mb-4 font-display text-sm font-bold">Gallery</h3>
            {gallery.length === 0 ? (
              <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-white/10 text-sm text-white/30">
                Your generated images will appear here.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {gallery.map((img) => (
                  <motion.div
                    key={img.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-brand-purple/30 via-base-800 to-brand-blue/20"
                  >
                    <div className="flex h-full items-center justify-center p-3 text-center text-[11px] text-white/50">
                      {img.style} · {img.ratio}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 translate-y-full bg-black/70 p-2 text-[10px] text-white/70 transition-transform group-hover:translate-y-0">
                      <p className="truncate">{img.prompt}</p>
                    </div>
                    <button className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg bg-black/50 opacity-0 transition group-hover:opacity-100">
                      <Download size={12} />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
