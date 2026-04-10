"use client";
import { useState } from "react";
import { BarChart3, TrendingUp, Users, Heart, Eye, ArrowUpRight, ArrowDownRight, MessageCircle, Repeat2 } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const RANGE_OPTIONS = ["7 days", "30 days", "90 days"];

const reachData = [
  { date: "Apr 1", instagram: 4200, x: 1800, linkedin: 2100 },
  { date: "Apr 3", instagram: 5100, x: 2200, linkedin: 2800 },
  { date: "Apr 5", instagram: 4800, x: 1900, linkedin: 3100 },
  { date: "Apr 7", instagram: 6300, x: 2800, linkedin: 3400 },
  { date: "Apr 9", instagram: 5900, x: 3100, linkedin: 2900 },
  { date: "Apr 11", instagram: 7200, x: 2600, linkedin: 4100 },
  { date: "Apr 13", instagram: 8100, x: 3400, linkedin: 4600 },
];

const engagementData = [
  { date: "Apr 1", likes: 320, comments: 48, reposts: 82 },
  { date: "Apr 3", likes: 440, comments: 61, reposts: 103 },
  { date: "Apr 5", likes: 380, comments: 52, reposts: 91 },
  { date: "Apr 7", likes: 520, comments: 74, reposts: 128 },
  { date: "Apr 9", likes: 490, comments: 68, reposts: 115 },
  { date: "Apr 11", likes: 610, comments: 88, reposts: 142 },
  { date: "Apr 13", likes: 720, comments: 102, reposts: 178 },
];

const platformShare = [
  { name: "Instagram", value: 52, color: "#e1306c" },
  { name: "X (Twitter)", value: 28, color: "#1da1f2" },
  { name: "LinkedIn", value: 20, color: "#0077b5" },
];

const topPosts = [
  { platform: "instagram", color: "#e1306c", caption: "Summer sale is here! Get 30% off all products...", reach: 8420, likes: 642, comments: 58, date: "Apr 11" },
  { platform: "linkedin", color: "#0077b5", caption: "We crossed 100 clients! Here's what we learned...", reach: 6100, likes: 381, comments: 94, date: "Apr 9" },
  { platform: "x", color: "#1da1f2", caption: "Thread: 10 tips for building a strong brand presence 🧵", reach: 5800, likes: 290, comments: 43, date: "Apr 7" },
  { platform: "instagram", color: "#e1306c", caption: "Behind the scenes: Our team at work 📸", reach: 4920, likes: 518, comments: 36, date: "Apr 5" },
];

const summary = [
  { label: "Total Reach", value: "124.3K", change: "+12.4%", up: true, icon: Eye, color: "#a78bfa" },
  { label: "Followers", value: "18,920", change: "+3.2%", up: true, icon: Users, color: "#34d399" },
  { label: "Engagements", value: "9,841", change: "+8.7%", up: true, icon: Heart, color: "#f472b6" },
  { label: "Avg. Eng. Rate", value: "4.2%", change: "-0.3%", up: false, icon: TrendingUp, color: "#60a5fa" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string }) => {
  if (!active || !payload) return null;
  return (
    <div className="card p-3 text-xs">
      <p className="font-medium text-white mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: "#9ca3af" }}>{p.name}:</span>
          <span className="text-white font-medium">{p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function AnalyticsPage() {
  const [range, setRange] = useState("7 days");

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <BarChart3 size={22} color="#34d399" />
            Analytics
          </h1>
          <p style={{ color: "#6b7280" }} className="text-sm">Track performance across Instagram, X, and LinkedIn.</p>
        </div>
        <div className="flex gap-2">
          {RANGE_OPTIONS.map((r) => (
            <button key={r}
              className="text-xs px-3 py-1.5 rounded-lg border transition-all"
              style={{
                background: range === r ? "#05966920" : "#1a1a27",
                borderColor: range === r ? "#059669" : "#2d2d3d",
                color: range === r ? "#34d399" : "#9ca3af",
              }}
              onClick={() => setRange(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {summary.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${s.color}18` }}>
                <s.icon size={18} color={s.color} />
              </div>
              <span className="text-xs font-medium flex items-center gap-0.5" style={{ color: s.up ? "#34d399" : "#f87171" }}>
                {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {s.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-0.5">{s.value}</div>
            <div className="text-xs" style={{ color: "#6b7280" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 card p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Reach by Platform</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={reachData}>
              <defs>
                {[["instagram", "#e1306c"], ["x", "#1da1f2"], ["linkedin", "#0077b5"]].map(([key, color]) => (
                  <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" />
              <XAxis dataKey="date" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="instagram" name="Instagram" stroke="#e1306c" fill="url(#grad-instagram)" strokeWidth={2} />
              <Area type="monotone" dataKey="x" name="X" stroke="#1da1f2" fill="url(#grad-x)" strokeWidth={2} />
              <Area type="monotone" dataKey="linkedin" name="LinkedIn" stroke="#0077b5" fill="url(#grad-linkedin)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Platform Share</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={platformShare} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                {platformShare.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: "#111118", border: "1px solid #1e1e2e", borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-1.5 mt-2">
            {platformShare.map((p) => (
              <div key={p.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                  <span style={{ color: "#9ca3af" }}>{p.name}</span>
                </div>
                <span className="font-medium text-white">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 card p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Engagement Breakdown</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" />
              <XAxis dataKey="date" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="likes" name="Likes" fill="#f472b6" radius={[3, 3, 0, 0]} />
              <Bar dataKey="comments" name="Comments" fill="#a78bfa" radius={[3, 3, 0, 0]} />
              <Bar dataKey="reposts" name="Reposts" fill="#60a5fa" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Posts */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Top Posts</h2>
          <div className="flex flex-col gap-3">
            {topPosts.map((post, i) => (
              <div key={i} className="border-b pb-3 last:border-0 last:pb-0" style={{ borderColor: "#1e1e2e" }}>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: post.color }} />
                  <span className="text-xs" style={{ color: "#6b7280" }}>{post.date}</span>
                </div>
                <p className="text-xs mb-1.5 leading-relaxed" style={{ color: "#d1d5db" }}>{post.caption}</p>
                <div className="flex items-center gap-3 text-xs" style={{ color: "#6b7280" }}>
                  <span className="flex items-center gap-1"><Eye size={10} /> {post.reach.toLocaleString()}</span>
                  <span className="flex items-center gap-1"><Heart size={10} /> {post.likes}</span>
                  <span className="flex items-center gap-1"><MessageCircle size={10} /> {post.comments}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
