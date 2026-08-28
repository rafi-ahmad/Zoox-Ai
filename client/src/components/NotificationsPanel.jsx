import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, CheckCircle2, AlertTriangle, Crown, UserPlus } from "lucide-react";

const notifications = [
  { icon: Sparkles, color: "text-brand-violet bg-brand-violet/10", title: "AI Writer finished generating", desc: '"Q3 Marketing Blog Post" is ready to review.', time: "2 min ago", unread: true },
  { icon: CheckCircle2, color: "text-emerald-400 bg-emerald-500/10", title: "Task completed", desc: 'Sophia marked "Design Review" as done.', time: "18 min ago", unread: true },
  { icon: UserPlus, color: "text-blue-400 bg-blue-500/10", title: "New team member", desc: "David Kim joined the Zoox AI Website project.", time: "1 hour ago", unread: true },
  { icon: AlertTriangle, color: "text-amber-400 bg-amber-500/10", title: "Usage approaching limit", desc: "You've used 92% of your monthly AI requests.", time: "3 hours ago", unread: false },
  { icon: Crown, color: "text-amber-300 bg-amber-500/10", title: "Pro trial ending soon", desc: "Your Pro trial ends in 3 days — upgrade to keep access.", time: "1 day ago", unread: false },
  { icon: CheckCircle2, color: "text-emerald-400 bg-emerald-500/10", title: "Report ready", desc: '"Q2 Analysis" report has been generated.', time: "2 days ago", unread: false },
];

export default function NotificationsPanel({ onClose, onNavigate }) {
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
          <h3 className="text-sm font-semibold">Notifications</h3>
          <button className="text-xs font-medium text-brand-violet">Mark all read</button>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {notifications.map((n, i) => (
            <button
              key={i}
              onClick={onClose}
              className="flex w-full items-start gap-3 border-b border-white/[0.04] px-4 py-3 text-left transition hover:bg-white/[0.03] last:border-0"
            >
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${n.color}`}>
                <n.icon size={14} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-white/90">{n.title}</p>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-white/50">{n.desc}</p>
                <p className="mt-1 text-[10px] text-white/35">{n.time}</p>
              </div>
              {n.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-violet" />}
            </button>
          ))}
        </div>
        <button
          onClick={() => {
            onNavigate?.("/settings?tab=notifications");
            onClose();
          }}
          className="block w-full border-t border-white/[0.06] py-3 text-center text-xs font-medium text-brand-violet hover:bg-white/[0.03]"
        >
          Notification settings
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
