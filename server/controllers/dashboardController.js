// Deterministic mock analytics scoped to the logged-in user, shaped like a
// real analytics service response. Swap this generator for real queries
// (e.g. aggregating an AiRequest / TaskLog collection) as those land.

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const seededRandom = (seed) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

export const getOverview = async (req, res) => {
  const seed = String(req.user._id).split("").reduce((a, c) => a + c.charCodeAt(0), 1);
  const rand = seededRandom(seed);

  const stats = {
    totalProjects: { value: 120 + Math.floor(rand() * 40), change: +(rand() * 30).toFixed(1) },
    tasksCompleted: { value: 1000 + Math.floor(rand() * 400), change: +(rand() * 25).toFixed(1) },
    aiRequests: { value: 40000 + Math.floor(rand() * 12000), change: +(rand() * 40).toFixed(1) },
    hoursSaved: { value: 250 + Math.floor(rand() * 100), change: +(rand() * 30).toFixed(1) },
    successRate: { value: +(94 + rand() * 5).toFixed(1), change: +(rand() * 6).toFixed(1) },
  };

  const productivity = DAYS.map((day) => ({
    day,
    aiRequests: Math.floor(1500 + rand() * 2000),
    tasksCompleted: Math.floor(800 + rand() * 900),
    hoursSaved: Math.floor(80 + rand() * 150),
  }));

  const topTools = [
    { name: "AI Writer", value: 32.4, color: "#a855f7" },
    { name: "AI Image Generator", value: 8.7, color: "#3b82f6" },
    { name: "AI Chat Assistant", value: 5.6, color: "#22c55e" },
    { name: "Code Generator", value: 2.0, color: "#f59e0b" },
  ];

  const recentActivity = [
    { icon: "writer", text: "Blog post generated successfully", tool: "AI Writer", time: "2 min ago" },
    { icon: "image", text: 'Image created for "Futuristic City"', tool: "AI Image Generator", time: "15 min ago" },
    { icon: "code", text: "Code snippet generated", tool: "Code Generator", time: "1 hour ago" },
    { icon: "report", text: 'Report "Q2 Analysis" completed', tool: "AI Analyzer", time: "3 hours ago" },
    { icon: "voice", text: "Voice note transcribed", tool: "Voice to Text", time: "5 hours ago" },
  ];

  const performance = [
    { metric: "Speed", you: 88, team: 74 },
    { metric: "Accuracy", you: 92, team: 81 },
    { metric: "Quality", you: 85, team: 78 },
    { metric: "Creativity", you: 79, team: 70 },
    { metric: "Efficiency", you: 90, team: 76 },
  ];

  const storage = { used: 45.6, total: 100 };

  res.json({ stats, productivity, topTools, recentActivity, performance, storage });
};
