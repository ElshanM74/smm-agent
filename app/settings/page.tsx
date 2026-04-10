"use client";
import { useState } from "react";
import { Settings, Key, Bell, CheckCircle } from "lucide-react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    anthropicKey: "",
    openaiKey: "",
    bufferToken: "",
    brandName: "",
    industry: "",
    defaultTone: "Professional",
    notifyScheduled: true,
    notifyAnalytics: true,
  });

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <Settings size={22} color="#9ca3af" />
          Settings
        </h1>
        <p style={{ color: "#6b7280" }} className="text-sm">Configure your API keys, brand defaults, and preferences.</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* API Keys */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Key size={14} color="#a78bfa" />
            API Keys
          </h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="label">Anthropic API Key (Claude) *</label>
              <input type="password" className="input" placeholder="sk-ant-..."
                value={form.anthropicKey} onChange={(e) => setForm((f) => ({ ...f, anthropicKey: e.target.value }))} />
              <p className="text-xs mt-1" style={{ color: "#6b7280" }}>Required for AI content generation and marketing plans.</p>
            </div>
            <div>
              <label className="label">OpenAI API Key (DALL-E images)</label>
              <input type="password" className="input" placeholder="sk-..."
                value={form.openaiKey} onChange={(e) => setForm((f) => ({ ...f, openaiKey: e.target.value }))} />
              <p className="text-xs mt-1" style={{ color: "#6b7280" }}>Required for AI image generation.</p>
            </div>
            <div>
              <label className="label">Buffer Access Token (scheduling)</label>
              <input type="password" className="input" placeholder="Your Buffer token..."
                value={form.bufferToken} onChange={(e) => setForm((f) => ({ ...f, bufferToken: e.target.value }))} />
              <p className="text-xs mt-1" style={{ color: "#6b7280" }}>Required for publishing posts to social platforms.</p>
            </div>
          </div>
        </div>

        {/* Connected Platforms */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Connected Platforms</h2>
          <div className="flex flex-col gap-3">
            {[
              { name: "Instagram", icon: <span className="font-bold text-sm">IG</span>, color: "#e1306c", connected: false },
              { name: "X (Twitter)", icon: <span className="font-bold text-sm">𝕏</span>, color: "#1da1f2", connected: false },
              { name: "LinkedIn", icon: <span className="font-bold text-sm">in</span>, color: "#0077b5", connected: false },
            ].map((p) => (
              <div key={p.name} className="flex items-center justify-between p-3 rounded-lg" style={{ background: "#1a1a27" }}>
                <div className="flex items-center gap-3">
                  <span style={{ color: p.color }}>{p.icon}</span>
                  <span className="text-sm font-medium text-white">{p.name}</span>
                </div>
                <button className={p.connected ? "btn-secondary text-xs py-1 px-3" : "btn-primary text-xs py-1 px-3"}>
                  {p.connected ? "Disconnect" : "Connect"}
                </button>
              </div>
            ))}
          </div>
          <p className="text-xs mt-3" style={{ color: "#6b7280" }}>
            Connect via Buffer or add API tokens in .env.local for direct platform access.
          </p>
        </div>

        {/* Brand Defaults */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Brand Defaults</h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="label">Brand Name</label>
              <input className="input" placeholder="Your brand name"
                value={form.brandName} onChange={(e) => setForm((f) => ({ ...f, brandName: e.target.value }))} />
            </div>
            <div>
              <label className="label">Industry</label>
              <input className="input" placeholder="e.g. Technology, Fashion, Food & Beverage"
                value={form.industry} onChange={(e) => setForm((f) => ({ ...f, industry: e.target.value }))} />
            </div>
            <div>
              <label className="label">Default Content Tone</label>
              <select className="select" value={form.defaultTone}
                onChange={(e) => setForm((f) => ({ ...f, defaultTone: e.target.value }))}>
                {["Professional", "Casual", "Funny", "Inspirational", "Educational"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Bell size={14} color="#a78bfa" />
            Notifications
          </h2>
          <div className="flex flex-col gap-3">
            {[
              { key: "notifyScheduled", label: "Post scheduled reminders", desc: "Get notified before posts go live" },
              { key: "notifyAnalytics", label: "Weekly analytics digest", desc: "Receive weekly performance summary" },
            ].map((n) => (
              <div key={n.key} className="flex items-center justify-between p-3 rounded-lg" style={{ background: "#1a1a27" }}>
                <div>
                  <div className="text-sm font-medium text-white">{n.label}</div>
                  <div className="text-xs" style={{ color: "#6b7280" }}>{n.desc}</div>
                </div>
                <button
                  onClick={() => setForm((f) => ({ ...f, [n.key]: !f[n.key as keyof typeof f] }))}
                  className="w-10 h-5 rounded-full transition-all relative"
                  style={{
                    background: form[n.key as keyof typeof form] ? "#7c3aed" : "#2d2d3d",
                  }}>
                  <span className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all"
                    style={{ left: form[n.key as keyof typeof form] ? "22px" : "2px" }} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button className="btn-primary w-full justify-center" onClick={save}>
          {saved ? <><CheckCircle size={15} /> Saved!</> : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
