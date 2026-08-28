import React, { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Check, Download, Loader2, Lock, Sparkles } from "lucide-react";
import AppShell from "../components/AppShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    features: ["500 AI requests / mo", "Basic AI tools", "1 GB storage", "Community support"],
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    popular: true,
    features: ["Unlimited AI requests", "All AI tools & Analyzer", "100 GB storage", "Priority support", "Advanced analytics", "Custom templates"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Everything in Pro", "Dedicated account manager", "SSO & advanced security", "Custom integrations", "SLA & onboarding"],
  },
];

const invoices = [
  { id: "INV-2026-005", date: "May 1, 2026", amount: "$29.00", status: "Paid" },
  { id: "INV-2026-004", date: "Apr 1, 2026", amount: "$29.00", status: "Paid" },
  { id: "INV-2026-003", date: "Mar 1, 2026", amount: "$29.00", status: "Paid" },
  { id: "INV-2026-002", date: "Feb 1, 2026", amount: "$29.00", status: "Paid" },
];

function formatCardNumber(v) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}

function PaymentModal({ plan, onClose, onConfirm }) {
  const [card, setCard] = useState("");
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [processing, setProcessing] = useState(false);

  const handlePay = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onConfirm();
    }, 1400);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <motion.form
        onSubmit={handlePay}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-md p-6"
      >
        <div className="mb-1 flex items-center gap-2">
          <Lock size={14} className="text-emerald-400" />
          <h3 className="font-display text-base font-bold">Upgrade to {plan.name}</h3>
        </div>
        <p className="mb-5 text-xs text-white/50">{plan.price}{plan.period} · billed monthly, cancel anytime.</p>

        <div className="space-y-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">Name on card</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Rafi Ahmad" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/60">Card number</label>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 focus-within:border-brand-violet/50">
              <CreditCard size={15} className="text-white/40" />
              <input
                required
                value={card}
                onChange={(e) => setCard(formatCardNumber(e.target.value))}
                placeholder="4242 4242 4242 4242"
                className="w-full bg-transparent text-sm outline-none placeholder:text-white/30"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/60">Expiry</label>
              <input required value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/60">CVC</label>
              <input required value={cvc} onChange={(e) => setCvc(e.target.value.slice(0, 4))} placeholder="123" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-brand-violet/50" />
            </div>
          </div>
        </div>

        <div className="mt-5 flex gap-3">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button type="submit" disabled={processing} className="btn-primary flex-1">
            {processing ? <Loader2 size={16} className="animate-spin" /> : <Lock size={14} />}
            {processing ? "Processing..." : `Pay ${plan.price}`}
          </button>
        </div>
        <p className="mt-3 text-center text-[10px] text-white/30">
          This is a demo payment form — no real charge is made. Wire it to Stripe / your payment provider.
        </p>
      </motion.form>
    </motion.div>
  );
}

export default function Billing() {
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [currentPlan, setCurrentPlan] = useState(user?.plan || "Free");
  const [toast, setToast] = useState(false);

  const confirmUpgrade = () => {
    setCurrentPlan(selectedPlan.name);
    setSelectedPlan(null);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <CreditCard size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">Billing</h1>
          <p className="text-sm text-white/50">Manage your plan, payment method and billing history.</p>
        </div>
      </div>

      <div className="glass-card mt-6 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs text-white/50">Current plan</p>
          <p className="mt-1 flex items-center gap-2 font-display text-lg font-bold">
            {currentPlan} {currentPlan === "Pro" && <Sparkles size={16} className="text-amber-400" />}
          </p>
          <p className="mt-1 text-xs text-white/40">
            {currentPlan === "Free" ? "Upgrade for unlimited AI requests." : "Next billing date: June 1, 2026"}
          </p>
        </div>
        {currentPlan !== "Free" && <button className="btn-secondary text-xs">Cancel Plan</button>}
      </div>

      <h2 className="mt-8 font-display text-base font-bold">Plans</h2>
      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {plans.map((p) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass-card relative flex flex-col p-6 ${p.popular ? "border-brand-violet/40 shadow-glow" : ""}`}
          >
            {p.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-[10px] font-semibold">
                Most Popular
              </span>
            )}
            <h3 className="font-display text-base font-bold">{p.name}</h3>
            <p className="mt-2 flex items-end gap-1">
              <span className="text-3xl font-extrabold">{p.price}</span>
              <span className="pb-1 text-xs text-white/40">{p.period}</span>
            </p>
            <ul className="mt-5 flex-1 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-xs text-white/60">
                  <Check size={14} className="mt-0.5 shrink-0 text-emerald-400" /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => p.name !== currentPlan && p.name !== "Enterprise" && setSelectedPlan(p)}
              disabled={p.name === currentPlan}
              className={`mt-6 w-full rounded-xl py-2.5 text-sm font-semibold transition ${
                p.name === currentPlan
                  ? "cursor-default border border-white/10 text-white/40"
                  : p.popular
                  ? "btn-primary"
                  : "btn-secondary"
              }`}
            >
              {p.name === currentPlan ? "Current Plan" : p.name === "Enterprise" ? "Contact Sales" : `Upgrade to ${p.name}`}
            </button>
          </motion.div>
        ))}
      </div>

      <h2 className="mt-8 font-display text-base font-bold">Billing History</h2>
      <div className="glass-card mt-4 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/[0.06] text-white/40">
              <th className="px-5 py-3 font-medium">Invoice</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b border-white/[0.04] last:border-0">
                <td className="px-5 py-3 font-medium text-white/80">{inv.id}</td>
                <td className="px-5 py-3 text-white/50">{inv.date}</td>
                <td className="px-5 py-3 text-white/50">{inv.amount}</td>
                <td className="px-5 py-3">
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">{inv.status}</span>
                </td>
                <td className="px-5 py-3">
                  <button className="flex items-center gap-1.5 text-brand-violet hover:underline">
                    <Download size={12} /> PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPlan && <PaymentModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} onConfirm={confirmUpgrade} />}

      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 text-sm"
        >
          <Check size={16} className="text-emerald-400" /> Upgraded to {currentPlan} successfully!
        </motion.div>
      )}
    </AppShell>
  );
}
