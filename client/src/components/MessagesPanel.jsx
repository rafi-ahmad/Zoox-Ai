import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  { name: "Sophia Martinez", initials: "SM", text: "Can you review the latest AI Writer draft before EOD?", time: "5m", unread: true },
  { name: "David Kim", initials: "DK", text: "Sent over the updated product mockups 🎨", time: "42m", unread: true },
  { name: "James Anderson", initials: "JA", text: "Great work on the automation workflow!", time: "2h", unread: false },
  { name: "ZOOX AI Team", initials: "Z", text: "Your weekly productivity report is ready.", time: "1d", unread: false },
];

export default function MessagesPanel({ onClose, onNavigate }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -8, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.97 }}
        transition={{ duration: 0.15 }}
        className="glass-card absolute right-0 top-12 z-50 w-80 overflow-hidden sm:w-96"
      >
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
          <h3 className="text-sm font-semibold">Messages</h3>
          <button className="text-xs font-medium text-brand-violet">Mark all read</button>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {messages.map((m, i) => (
            <button
              key={i}
              onClick={onClose}
              className="flex w-full items-center gap-3 border-b border-white/[0.04] px-4 py-3 text-left transition hover:bg-white/[0.03] last:border-0"
            >
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold">
                {m.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-xs font-medium text-white/90">{m.name}</p>
                  <span className="ml-2 shrink-0 text-[10px] text-white/35">{m.time}</span>
                </div>
                <p className="mt-0.5 truncate text-[11px] text-white/50">{m.text}</p>
              </div>
              {m.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />}
            </button>
          ))}
        </div>
        <button
          onClick={() => {
            onNavigate?.("/ai-chat-assistant");
            onClose();
          }}
          className="block w-full border-t border-white/[0.06] py-3 text-center text-xs font-medium text-brand-violet hover:bg-white/[0.03]"
        >
          Open all messages
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
