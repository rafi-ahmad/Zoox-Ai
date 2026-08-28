import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FolderKanban, CheckCircle2, Sparkles, Clock, Target, CalendarDays, Plus } from "lucide-react";
import AppShell from "../components/AppShell.jsx";
import StatCard from "../components/StatCard.jsx";
import ProductivityChart from "../components/ProductivityChart.jsx";
import TopToolsDonut from "../components/TopToolsDonut.jsx";
import RecentActivity from "../components/RecentActivity.jsx";
import AIAssistantPanel from "../components/AIAssistantPanel.jsx";
import ProjectsTable from "../components/ProjectsTable.jsx";
import PerformanceRadar from "../components/PerformanceRadar.jsx";
import StorageUsage from "../components/StorageUsage.jsx";
import UpgradeBanner from "../components/UpgradeBanner.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";

const sparkPoints = (seed) =>
  Array.from({ length: 8 })
    .map((_, i) => `${i * 14},${24 - (Math.sin(i + seed) * 6 + 12)}`)
    .join(" ");

export default function Dashboard() {
  const { user } = useAuth();
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api
      .get("/dashboard/overview")
      .then(({ data }) => mounted && setOverview(data))
      .catch(() => mounted && setOverview(null))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  const stats = overview?.stats;

  return (
    <AppShell>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold">
            Welcome back, {user?.name?.split(" ")[0] || "there"}! 👋
          </h1>
          <p className="mt-1 text-sm text-white/50">Here's what's happening with your workspace today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary !px-4 !py-2.5 text-xs">
            <CalendarDays size={14} /> This Week
          </button>
          <button className="btn-primary !px-4 !py-2.5 text-xs">
            <Plus size={14} /> New Project
          </button>
        </div>
      </div>

      {loading ? (
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="glass-card h-32 animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
            <StatCard icon={FolderKanban} label="Total Projects" value={stats.totalProjects.value} change={stats.totalProjects.change} colorFrom="bg-brand-violet/25" sparkline={sparkPoints(1)} />
            <StatCard icon={CheckCircle2} label="Tasks Completed" value={stats.tasksCompleted.value} change={stats.tasksCompleted.change} colorFrom="bg-blue-500/25" sparkline={sparkPoints(2)} />
            <StatCard icon={Sparkles} label="AI Requests" value={stats.aiRequests.value} change={stats.aiRequests.change} colorFrom="bg-emerald-500/25" sparkline={sparkPoints(3)} />
            <StatCard icon={Clock} label="Hours Saved" value={stats.hoursSaved.value} change={stats.hoursSaved.change} colorFrom="bg-amber-500/25" sparkline={sparkPoints(4)} />
            <StatCard icon={Target} label="Success Rate" value={stats.successRate.value} change={stats.successRate.change} format={(v) => `${v.toFixed(1)}%`} colorFrom="bg-pink-500/25" sparkline={sparkPoints(5)} />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <ProductivityChart data={overview.productivity} />
            </div>
            <TopToolsDonut data={overview.topTools} />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <AIAssistantPanel />
            <div className="lg:col-span-2">
              <ProjectsTable />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <RecentActivity items={overview.recentActivity} />
            <PerformanceRadar data={overview.performance} />
            <StorageUsage used={overview.storage.used} total={overview.storage.total} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6"
          >
            <UpgradeBanner />
          </motion.div>
        </>
      )}
    </AppShell>
  );
}
