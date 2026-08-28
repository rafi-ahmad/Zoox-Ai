import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Plus, Bot, User as UserIcon } from "lucide-react";
import AppShell from "../components/AppShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const suggestions = [
  "Summarize my recent project activity",
  "Draft a follow-up email to a client",
  "Give me 5 ideas for a product launch post",
];

export default function AiChatAssistant() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    { role: "assistant", text: `Hi ${user?.name?.split(" ")[0] || "there"}! I'm your ZOOX AI assistant. Ask me anything about your workspace.` },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = (text) => {
    const value = text ?? input;
    if (!value.trim()) return;
    setMessages((m) => [...m, { role: "user", text: value }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "This is a demo response — connect this chat to your AI model endpoint (e.g. POST /api/ai/chat) to get real answers." },
      ]);
    }, 700);
  };

  return (
    <AppShell>
      <div className="flex h-[calc(100vh-9rem)] gap-6">
        <div className="hidden w-64 shrink-0 flex-col gap-3 lg:flex">
          <button className="btn-primary w-full !py-2.5 text-sm">
            <Plus size={15} /> New Conversation
          </button>
          <div className="glass-card flex-1 space-y-1 overflow-y-auto p-3">
            {["Project ideas", "Email drafts", "Data summary", "Marketing copy"].map((c) => (
              <button key={c} className="w-full truncate rounded-lg px-3 py-2 text-left text-xs text-white/60 transition hover:bg-white/[0.05] hover:text-white">
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card flex flex-1 flex-col p-5">
          <div className="mb-4 flex items-center gap-2">
            <MessageSquare size={16} className="text-brand-violet" />
            <h1 className="font-display text-sm font-bold">AI Chat Assistant</h1>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${m.role === "user" ? "bg-white/10" : "bg-brand-gradient"}`}>
                  {m.role === "user" ? <UserIcon size={14} /> : <Bot size={14} />}
                </div>
                <div className={`max-w-lg rounded-2xl px-4 py-2.5 text-sm ${m.role === "user" ? "bg-brand-gradient" : "border border-white/[0.06] bg-white/[0.03] text-white/80"}`}>
                  {m.text}
                </div>
              </motion.div>
            ))}
            <div ref={endRef} />
          </div>

          {messages.length === 1 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/60 transition hover:border-brand-violet/40 hover:text-white">
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="mt-2 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-white/30"
            />
            <button type="submit" className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </AppShell>
  );
}
