"use client";
import { useState } from "react";
import { Search, TrendingUp, Users, Eye, Hash, RefreshCw, ExternalLink, Sparkles } from "lucide-react";

interface Competitor {
  name: string;
  platform: string;
  followers: string;
  engagement: string;
  postsPerWeek: number;
  topTopics: string[];
  recentPost: string;
  trend: "up" | "down" | "stable";
}

interface Trend {
  hashtag: string;
  volume: string;
  change: string;
  platforms: string[];
  category: string;
}

const MOCK_COMPETITORS: Competitor[] = [
  {
    name: "BrandX",
    platform: "Instagram",
    followers: "84.2K",
    engagement: "4.8%",
    postsPerWeek: 5,
    topTopics: ["Product launches", "Behind the scenes", "User stories"],
    recentPost: "Introducing our new Spring collection! 🌸 #fashion #spring2026",
    trend: "up",
  },
  {
    name: "TechNova",
    platform: "LinkedIn",
    followers: "32.1K",
    engagement: "3.2%",
    postsPerWeek: 3,
    topTopics: ["Industry insights", "Team culture", "Product updates"],
    recentPost: "We just published our State of AI report — 10k downloads in 48 hours!",
    trend: "up",
  },
  {
    name: "GrowFast",
    platform: "X",
    followers: "21.5K",
    engagement: "2.9%",
    postsPerWeek: 14,
    topTopics: ["Tips & tricks", "Threads", "Hot takes"],
    recentPost: "Thread: 7 growth hacks that actually work in 2026 🧵",
    trend: "stable",
  },
];

const MOCK_TRENDS: Trend[] = [
  { hashtag: "#AI2026", volume: "2.4M", change: "+340%", platforms: ["Instagram", "X", "LinkedIn"], category: "Technology" },
  { hashtag: "#CreatorEconomy", volume: "1.8M", change: "+120%", platforms: ["Instagram", "X"], category: "Business" },
  { hashtag: "#Sustainability", volume: "3.1M", change: "+89%", platforms: ["Instagram", "LinkedIn"], category: "Lifestyle" },
  { hashtag: "#RemoteWork", volume: "1.2M", change: "+45%", platforms: ["LinkedIn", "X"], category: "Work" },
  { hashtag: "#ProductLaunch", volume: "890K", change: "+67%", platforms: ["Instagram", "LinkedIn"], category: "Marketing" },
  { hashtag: "#GrowthHacking", volume: "760K", change: "+38%", platforms: ["X", "LinkedIn"], category: "Marketing" },
];

const platformColor: Record<string, string> = {
  Instagram: "#e1306c",
  X: "#1da1f2",
  LinkedIn: "#0077b5",
};

export default function MonitorPage() {
  const [competitorInput, setCompetitorInput] = useState("");
  const [competitors, setCompetitors] = useState<Competitor[]>(MOCK_COMPETITORS);
  const [trends, setTrends] = useState<Trend[]>(MOCK_TRENDS);
  const [loadingAnalysis, setLoadingAnalysis] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<"competitors" | "trends">("competitors");

  async function analyzeCompetitor(name: string) {
    setLoadingAnalysis(name);
    setAnalysis((a) => ({ ...a, [name]: "" }));
    try {
      const res = await fetch("/api/monitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "competitor", name }),
      });
      if (!res.ok) throw new Error();
      const reader = res.body?.getReader();
      if (!reader) return;
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setAnalysis((a) => ({ ...a, [name]: (a[name] || "") + decoder.decode(value) }));
      }
    } catch {
      setAnalysis((a) => ({ ...a, [name]: "Failed to analyze. Check your API key." }));
    } finally {
      setLoadingAnalysis(null);
    }
  }

  function addCompetitor() {
    if (!competitorInput.trim()) return;
    const mock: Competitor = {
      name: competitorInput,
      platform: "Instagram",
      followers: "—",
      engagement: "—",
      postsPerWeek: 0,
      topTopics: ["Analyzing..."],
      recentPost: "Run analysis to see recent activity.",
      trend: "stable",
    };
    setCompetitors((c) => [...c, mock]);
    setCompetitorInput("");
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <Search size={22} color="#fbbf24" />
          Competitor & Trend Monitor
        </h1>
        <p style={{ color: "#6b7280" }} className="text-sm">
          Track competitors and discover trending topics across all platforms.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button className={`tab ${activeTab === "competitors" ? "active" : ""}`} onClick={() => setActiveTab("competitors")}>
          <Users size={13} style={{ display: "inline", marginRight: 4 }} />
          Competitors
        </button>
        <button className={`tab ${activeTab === "trends" ? "active" : ""}`} onClick={() => setActiveTab("trends")}>
          <TrendingUp size={13} style={{ display: "inline", marginRight: 4 }} />
          Trending Topics
        </button>
      </div>

      {/* Competitors Tab */}
      {activeTab === "competitors" && (
        <div>
          {/* Add Competitor */}
          <div className="card p-4 mb-6 flex items-center gap-3">
            <Search size={15} color="#6b7280" />
            <input className="input flex-1" style={{ border: "none", background: "transparent", padding: 0 }}
              placeholder="Enter competitor name or handle (e.g. @brandname)..."
              value={competitorInput}
              onChange={(e) => setCompetitorInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCompetitor()} />
            <button className="btn-primary text-sm py-2 px-4" onClick={addCompetitor}>
              Track
            </button>
          </div>

          {/* Competitor Cards */}
          <div className="grid grid-cols-1 gap-5">
            {competitors.map((c) => (
              <div key={c.name} className="card p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{ background: "linear-gradient(135deg, #7c3aed, #db2777)" }}>
                      {c.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{c.name}</div>
                      <div className="text-xs" style={{ color: "#6b7280" }}>{c.platform}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-full" style={{
                      background: c.trend === "up" ? "#34d39920" : c.trend === "down" ? "#f8717120" : "#6b728020",
                      color: c.trend === "up" ? "#34d399" : c.trend === "down" ? "#f87171" : "#6b7280",
                    }}>
                      {c.trend === "up" ? "↑ Growing" : c.trend === "down" ? "↓ Declining" : "→ Stable"}
                    </span>
                    <button className="btn-secondary text-xs py-1.5 px-3"
                      onClick={() => analyzeCompetitor(c.name)}
                      disabled={loadingAnalysis === c.name}>
                      {loadingAnalysis === c.name
                        ? <><RefreshCw size={11} className="animate-spin" /> Analyzing...</>
                        : <><Sparkles size={11} /> AI Analysis</>}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-3 mb-4">
                  {[
                    { label: "Followers", value: c.followers, icon: Users },
                    { label: "Engagement", value: c.engagement, icon: TrendingUp },
                    { label: "Posts/Week", value: c.postsPerWeek.toString(), icon: Eye },
                    { label: "Top Topics", value: c.topTopics.length.toString(), icon: Hash },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-2 rounded-lg" style={{ background: "#1a1a27" }}>
                      <div className="text-sm font-bold text-white">{stat.value}</div>
                      <div className="text-xs" style={{ color: "#6b7280" }}>{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mb-3">
                  <span className="text-xs font-medium" style={{ color: "#9ca3af" }}>Top Topics: </span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {c.topTopics.map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ background: "#7c3aed20", color: "#a78bfa" }}>{t}</span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-lg mb-3" style={{ background: "#1a1a27" }}>
                  <span className="text-xs font-medium" style={{ color: "#9ca3af" }}>Recent Post: </span>
                  <p className="text-xs mt-0.5" style={{ color: "#d1d5db" }}>{c.recentPost}</p>
                </div>

                {analysis[c.name] && (
                  <div className="p-3 rounded-lg border" style={{ background: "#0d0d14", borderColor: "#7c3aed40" }}>
                    <div className="text-xs font-medium mb-1" style={{ color: "#a78bfa" }}>
                      <Sparkles size={11} style={{ display: "inline", marginRight: 4 }} />
                      AI Analysis
                    </div>
                    <pre className="text-xs leading-relaxed whitespace-pre-wrap" style={{ color: "#d1d5db", fontFamily: "inherit" }}>
                      {analysis[c.name]}
                      {loadingAnalysis === c.name && <span className="typing-indicator" />}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trends Tab */}
      {activeTab === "trends" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm" style={{ color: "#6b7280" }}>Trending hashtags and topics right now</p>
            <button className="btn-secondary text-xs py-1.5 px-3">
              <RefreshCw size={11} />
              Refresh
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {trends.map((t, i) => (
              <div key={t.hashtag} className="card-hover p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold" style={{ color: "#6b7280" }}>#{i + 1}</span>
                    <div>
                      <div className="font-semibold text-white text-sm">{t.hashtag}</div>
                      <div className="text-xs" style={{ color: "#6b7280" }}>{t.category}</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold" style={{ color: "#34d399" }}>{t.change}</span>
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="text-xs">
                    <span style={{ color: "#6b7280" }}>Volume: </span>
                    <span className="font-medium text-white">{t.volume}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {t.platforms.map((p) => (
                    <span key={p} className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: `${platformColor[p]}20`, color: platformColor[p] }}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
