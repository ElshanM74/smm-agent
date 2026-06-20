"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Sparkles,
  CalendarDays,
  BarChart3,
  Search,
  ScrollText,
  Settings,
  Zap,
} from "lucide-react";

const nav = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/plan", icon: FileText, label: "Marketing Plan" },
  { href: "/create", icon: Sparkles, label: "Content Creator" },
  { href: "/calendar", icon: CalendarDays, label: "Scheduler" },
  { href: "/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/monitor", icon: Search, label: "Monitor" },
  { href: "/letter", icon: ScrollText, label: "Letter" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside
      className="fixed left-0 top-0 h-full w-60 flex flex-col border-r"
      style={{
        background: "#0d0d14",
        borderColor: "#1e1e2e",
        zIndex: 50,
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b" style={{ borderColor: "#1e1e2e" }}>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #7c3aed, #db2777)" }}
        >
          <Zap size={16} color="white" />
        </div>
        <div>
          <div className="font-bold text-sm text-white">SMM Agent</div>
          <div className="text-xs" style={{ color: "#6b7280" }}>AI Marketing</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {nav.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className={`sidebar-link ${active ? "active" : ""}`}>
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Platforms */}
      <div className="px-4 py-4 border-t" style={{ borderColor: "#1e1e2e" }}>
        <div className="label mb-2">Connected Platforms</div>
        <div className="flex flex-col gap-1.5">
          {[
            { name: "Instagram", color: "#e1306c", dot: "🟣" },
            { name: "X (Twitter)", color: "#1da1f2", dot: "⚫" },
            { name: "LinkedIn", color: "#0077b5", dot: "🔵" },
          ].map((p) => (
            <div key={p.name} className="flex items-center gap-2 text-xs" style={{ color: "#9ca3af" }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color, flexShrink: 0 }} />
              {p.name}
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="px-3 pb-4">
        <Link href="/settings" className={`sidebar-link ${pathname === "/settings" ? "active" : ""}`}>
          <Settings size={16} />
          Settings
        </Link>
      </div>
    </aside>
  );
}
