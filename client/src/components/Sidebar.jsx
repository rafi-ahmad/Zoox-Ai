import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, PenTool, Image as ImageIcon, MessageSquare, Code, Mic, BarChart2,
  FolderKanban, Users, Share2, LayoutTemplate, PieChart, FileText, Workflow, Plug, Key,
  CreditCard, Settings, HelpCircle, Crown, Zap, X,
} from "lucide-react";

const sections = [
  {
    label: "AI Platform",
    items: [
      { to: "/ai-writer", label: "AI Writer", icon: PenTool },
      { to: "/ai-image-generator", label: "AI Image Generator", icon: ImageIcon },
      { to: "/ai-chat-assistant", label: "AI Chat Assistant", icon: MessageSquare },
      { to: "/code-generator", label: "Code Generator", icon: Code },
      { to: "/voice-to-text", label: "Voice to Text", icon: Mic },
      { to: "/ai-analyzer", label: "AI Analyzer", icon: BarChart2 },
    ],
  },
  {
    label: "Projects",
    items: [
      { to: "/projects?view=all", label: "All Projects", icon: FolderKanban },
      { to: "/projects?view=my", label: "My Projects", icon: Users },
      { to: "/projects?view=shared", label: "Shared with Me", icon: Share2 },
      { to: "/projects?view=templates", label: "Templates", icon: LayoutTemplate },
    ],
  },
  {
    label: "Data & Analytics",
    items: [
      { to: "/analytics?tab=analytics", label: "Analytics", icon: PieChart },
      { to: "/analytics?tab=reports", label: "Reports", icon: FileText },
    ],
  },
  {
    label: "Automation",
    items: [
      { to: "/workflows", label: "Workflows", icon: Workflow },
      { to: "/integrations?tab=integrations", label: "Integrations", icon: Plug },
      { to: "/integrations?tab=api-keys", label: "API Keys", icon: Key },
    ],
  },
  {
    label: "Account",
    items: [
      { to: "/billing", label: "Billing", icon: CreditCard },
      { to: "/settings?tab=profile", label: "Settings", icon: Settings },
      { to: "/settings?tab=help", label: "Help & Support", icon: HelpCircle },
    ],
  },
];

const linkClasses = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
    isActive
      ? "bg-brand-gradient font-medium text-white shadow-glow-sm"
      : "text-white/60 hover:bg-white/[0.05] hover:text-white"
  }`;

function SidebarContent() {
  const navigate = useNavigate();
  return (
    <div className="flex h-full flex-col">
      <div className="px-4 pb-6 pt-2">
        <div className="flex items-center gap-2 px-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
            <Zap size={16} />
          </span>
          <span className="font-display text-base font-bold">ZOOX AI</span>
        </div>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-4">
        <div>
          <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-white/30">Main</p>
          <NavLink to="/dashboard" className={linkClasses} end>
            <LayoutDashboard size={16} /> Dashboard
          </NavLink>
        </div>

        {sections.map((sec) => (
          <div key={sec.label}>
            <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-white/30">
              {sec.label}
            </p>
            <div className="space-y-1">
              {sec.items.map((item) => (
                <NavLink key={item.label} to={item.to} className={linkClasses}>
                  <item.icon size={16} /> {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4">
        <div className="glass-card relative overflow-hidden p-4">
          <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-brand-purple/30 blur-2xl" />
          <Crown size={18} className="text-amber-400" />
          <p className="mt-2 text-sm font-semibold">Upgrade to Pro</p>
          <p className="mt-1 text-xs text-white/50">Unlock all features and boost your productivity.</p>
          <button onClick={() => navigate("/billing?section=plans")} className="btn-primary mt-3 w-full !py-2 text-xs">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/[0.06] bg-base-900/70 backdrop-blur-xl lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-white/[0.06] bg-base-900 lg:hidden"
            >
              <button onClick={onClose} className="absolute right-3 top-3 text-white/50" aria-label="Close menu">
                <X size={18} />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
