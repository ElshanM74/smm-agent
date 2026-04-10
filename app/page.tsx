"use client";
import { TrendingUp, Users, Heart, Repeat2, Eye, ArrowUpRight, Sparkles, CalendarDays, BarChart3, FileText } from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "Total Reach", value: "124.3K", change: "+12.4%", icon: Eye, color: "#a78bfa" },
  { label: "Followers", value: "18,920", change: "+3.2%", icon: Users, color: "#34d399" },
  { label: "Engagements", value: "9,841", change: "+8.7%", icon: Heart, color: "#f472b6" },
  { label: "Reposts", value: "1,203", change: "+5.1%", icon: Repeat2, color: "#60a5fa" },
];

const recentPosts = [
  {
    platform: "Instagram",
    platformColor: "#e1306c",
    caption: "🚀 Excited to announce our new product launch! After months of hard work...",
    date: "Today, 9:00 AM",
    status: "published",
    likes: 342,
    comments: 28,
  },
  {
    platform: "LinkedIn",
    platformColor: "#0077b5",
    caption: "Thrilled to share that our team just crossed 100 clients milestone...",
    date: "Yesterday, 3:30 PM",
    status: "published",
    likes: 187,
    comments: 41,
  },
  {
    platform: "X",
    platformColor: "#1da1f2",
    caption: "Big news coming soon. Stay tuned 🔥 #startup #tech",
    date: "Apr 9, 11:00 AM",
    status: "scheduled",
    likes: 0,
    comments: 0,
  },
];

const quickActions = [
  { href: "/plan", icon: FileText, label: "Generate Marketing Plan", desc: "AI-powered strategy for your brand", color: "#7c3aed" },
  { href: "/create", icon: Sparkles, label: "Create Content", desc: "Posts, images, captions with AI", color: "#db2777" },
  { href: "/calendar", icon: CalendarDays, label: "Schedule Posts", desc: "Plan your content calendar", color: "#0891b2" },
  { href: "/analytics", icon: BarChart3, label: "View Analytics", desc: "Track performance across platforms", color: "#059669" },
];

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Good morning 👋</h1>
        <p style={{ color: "#6b7280" }} className="text-sm">
          Here&apos;s what&apos;s happening with your social media today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${s.color}18` }}>
                <s.icon size={18} color={s.color} />
              </div>
              <span className="text-xs font-medium flex items-center gap-0.5" style={{ color: "#34d399" }}>
                <ArrowUpRight size={12} />
                {s.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-0.5">{s.value}</div>
            <div className="text-xs" style={{ color: "#6b7280" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="col-span-1">
          <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Sparkles size={14} color="#a78bfa" />
            Quick Actions
          </h2>
          <div className="flex flex-col gap-3">
            {quickActions.map((a) => (
              <Link key={a.href} href={a.href} className="card-hover p-4 block">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${a.color}20` }}>
                    <a.icon size={15} color={a.color} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white mb-0.5">{a.label}</div>
                    <div className="text-xs" style={{ color: "#6b7280" }}>{a.desc}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="col-span-2">
          <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <TrendingUp size={14} color="#a78bfa" />
            Recent Posts
          </h2>
          <div className="flex flex-col gap-3">
            {recentPosts.map((post, i) => (
              <div key={i} className="card p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: post.platformColor }} />
                    <span className="text-xs font-medium" style={{ color: "#9ca3af" }}>{post.platform}</span>
                    <span className="text-xs" style={{ color: "#4b5563" }}>·</span>
                    <span className="text-xs" style={{ color: "#4b5563" }}>{post.date}</span>
                  </div>
                  <span className="badge text-xs" style={{
                    background: post.status === "published" ? "#05966920" : "#7c3aed20",
                    color: post.status === "published" ? "#34d399" : "#a78bfa",
                  }}>
                    {post.status}
                  </span>
                </div>
                <p className="text-sm text-white mb-3 leading-relaxed">{post.caption}</p>
                {post.status === "published" && (
                  <div className="flex items-center gap-4">
                    <span className="text-xs flex items-center gap-1" style={{ color: "#6b7280" }}>
                      <Heart size={11} /> {post.likes}
                    </span>
                    <span className="text-xs" style={{ color: "#6b7280" }}>💬 {post.comments}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
