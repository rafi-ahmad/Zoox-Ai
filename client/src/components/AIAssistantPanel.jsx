import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bot, PenTool, BarChart2, Image as ImageIcon, Send } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function AIAssistantPanel() {
  const { user } = useAuth();
  const [message, setMessage] = useState("");

  return (
    <div className="glass-card flex flex-col p-5">
      <h3 className="mb-4 font-display text-sm font-bold">AI Assistant</h3>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow"
        >
          <Bot size={28} />
        </motion.div>
        <p className="mt-4 text-sm font-semibold">Hi {user?.name?.split(" ")[0] || "there"}! 👋</p>
        <p className="text-xs text-white/50">How can I help you today?</p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2">
        {[
          { icon: PenTool, label: "Generate content" },
          { icon: BarChart2, label: "Analyze data" },
          { icon: ImageIcon, label: "Create image" },
        ].map((a) => (
          <button
            key={a.label}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-left text-xs font-medium text-white/75 transition hover:border-brand-violet/40 hover:bg-white/[0.06]"
          >
            <a.icon size={14} className="text-brand-violet" /> {a.label}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMessage("");
        }}
        className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5"
      >
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask me anything..."
          className="w-full bg-transparent text-xs outline-none placeholder:text-white/30"
        />
        <button type="submit" className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-gradient">
          <Send size={12} />
        </button>
      </form>
    </div>
  );
}
