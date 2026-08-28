import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Search, Bell, MessageCircle, SunMedium, LogOut, Settings, CreditCard } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import NotificationsPanel from "./NotificationsPanel.jsx";
import MessagesPanel from "./MessagesPanel.jsx";

export default function TopHeader({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [openPanel, setOpenPanel] = useState(null); // 'notifications' | 'messages' | 'profile' | null
  const [dark, setDark] = useState(true);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpenPanel(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggle = (panel) => setOpenPanel((p) => (p === panel ? null : panel));

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-white/[0.06] bg-base-950/80 px-4 py-4 backdrop-blur-xl lg:px-8">
      <button onClick={onMenuClick} className="text-white/70 lg:hidden" aria-label="Open menu">
        <Menu size={20} />
      </button>

      <div className="hidden max-w-sm flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 sm:flex">
        <Search size={15} className="text-white/40" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-white/30"
        />
        <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-white/40">Ctrl+K</kbd>
      </div>

      <div ref={wrapRef} className="ml-auto flex items-center gap-3">
        <button
          onClick={() => setDark((d) => !d)}
          className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:text-white sm:flex"
          aria-label="Toggle theme"
        >
          <SunMedium size={16} />
        </button>

        <div className="relative">
          <button
            onClick={() => toggle("notifications")}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:text-white"
          >
            <Bell size={16} />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-violet text-[9px] font-bold">3</span>
          </button>
          {openPanel === "notifications" && (
            <NotificationsPanel onClose={() => setOpenPanel(null)} onNavigate={navigate} />
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => toggle("messages")}
            className="relative hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:text-white sm:flex"
          >
            <MessageCircle size={16} />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </button>
          {openPanel === "messages" && <MessagesPanel onClose={() => setOpenPanel(null)} onNavigate={navigate} />}
        </div>

        <div className="relative border-l border-white/10 pl-3">
          <button onClick={() => toggle("profile")} className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold leading-tight">{user?.name || "User"}</p>
              <p className="text-[10px] leading-tight text-brand-violet">{user?.plan || "Free"} Plan</p>
            </div>
          </button>

          {openPanel === "profile" && (
            <div className="glass-card absolute right-0 top-12 z-50 w-56 overflow-hidden">
              <div className="border-b border-white/[0.06] px-4 py-3">
                <p className="text-sm font-semibold">{user?.name}</p>
                <p className="text-xs text-white/40">{user?.email}</p>
              </div>
              <button
                onClick={() => { navigate("/settings?tab=profile"); setOpenPanel(null); }}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-xs text-white/70 hover:bg-white/[0.04]"
              >
                <Settings size={14} /> Account settings
              </button>
              <button
                onClick={() => { navigate("/billing"); setOpenPanel(null); }}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-xs text-white/70 hover:bg-white/[0.04]"
              >
                <CreditCard size={14} /> Billing
              </button>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2 border-t border-white/[0.06] px-4 py-2.5 text-left text-xs text-red-400 hover:bg-white/[0.04]"
              >
                <LogOut size={14} /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
