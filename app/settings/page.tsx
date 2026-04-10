"use client";
import { useState, useEffect } from "react";
import { Settings, Key, Bell, CheckCircle, AlertCircle, ExternalLink } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

interface ConnectionStatus {
  instagram: boolean;
  x: boolean;
  linkedin: boolean;
}

function SettingsContent() {
  const searchParams = useSearchParams();
  const [saved, setSaved] = useState(false);
  const [connections, setConnections] = useState<ConnectionStatus>({ instagram: false, x: false, linkedin: false });
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    brandName: "",
    industry: "",
    defaultTone: "Professional",
    notifyScheduled: true,
    notifyAnalytics: true,
  });

  // Handle OAuth callback params
  useEffect(() => {
    const connected = searchParams.get("connected");
    const error = searchParams.get("error");

    if (connected) {
      // Store token in localStorage (in production use a backend/DB)
      const platform = connected as keyof ConnectionStatus;
      const tokenKey = `${platform}_token`;
      const token = searchParams.get(`${platform}_token`);
      if (token) {
        localStorage.setItem(tokenKey, token);
      }
      setConnections((c) => ({ ...c, [platform]: true }));
      setSuccessMsg(`✓ ${connected.charAt(0).toUpperCase() + connected.slice(1)} connected successfully!`);
      setTimeout(() => setSuccessMsg(""), 5000);
      // Clean URL
      window.history.replaceState({}, "", "/settings");
    }

    if (error) {
      const messages: Record<string, string> = {
        instagram_denied: "Instagram connection was denied.",
        instagram_token: "Failed to get Instagram token. Check your Meta App credentials.",
        x_denied: "X connection was denied.",
        x_token: "Failed to get X token. Check your X App credentials.",
        linkedin_denied: "LinkedIn connection was denied.",
        linkedin_token: "Failed to get LinkedIn token. Check your LinkedIn App credentials.",
      };
      setErrorMsg(messages[error] || "Connection failed.");
      setTimeout(() => setErrorMsg(""), 6000);
      window.history.replaceState({}, "", "/settings");
    }

    // Restore from localStorage
    const newConnections = { ...connections };
    (["instagram", "x", "linkedin"] as const).forEach((p) => {
      if (localStorage.getItem(`${p}_token`)) newConnections[p] = true;
    });
    setConnections(newConnections);

    // Restore form
    const savedForm = localStorage.getItem("smm_settings");
    if (savedForm) setForm(JSON.parse(savedForm));
  }, []);

  function save() {
    localStorage.setItem("smm_settings", JSON.stringify(form));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function disconnect(platform: keyof ConnectionStatus) {
    localStorage.removeItem(`${platform}_token`);
    setConnections((c) => ({ ...c, [platform]: false }));
  }

  const platforms = [
    {
      key: "instagram" as const,
      name: "Instagram",
      icon: "IG",
      color: "#e1306c",
      connectUrl: "/api/auth/instagram",
      requiresNote: "Requires Meta Business account + Instagram Graph API access",
    },
    {
      key: "x" as const,
      name: "X (Twitter)",
      icon: "𝕏",
      color: "#1da1f2",
      connectUrl: "/api/auth/x",
      requiresNote: "Requires X Developer account (Free tier: 1,500 tweets/month)",
    },
    {
      key: "linkedin" as const,
      name: "LinkedIn",
      icon: "in",
      color: "#0077b5",
      connectUrl: "/api/auth/linkedin",
      requiresNote: "Requires LinkedIn Developer app with w_member_social permission",
    },
  ];

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <Settings size={22} color="#9ca3af" />
          Settings
        </h1>
        <p style={{ color: "#6b7280" }} className="text-sm">Configure API keys, connect social accounts, and set brand defaults.</p>
      </div>

      {successMsg && (
        <div className="mb-4 p-3 rounded-lg flex items-center gap-2 text-sm" style={{ background: "#05966920", border: "1px solid #059669", color: "#34d399" }}>
          <CheckCircle size={14} /> {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="mb-4 p-3 rounded-lg flex items-center gap-2 text-sm" style={{ background: "#f8717120", border: "1px solid #f87171", color: "#f87171" }}>
          <AlertCircle size={14} /> {errorMsg}
        </div>
      )}

      <div className="flex flex-col gap-6">
        {/* Connected Platforms */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-white mb-1">Connected Platforms</h2>
          <p className="text-xs mb-4" style={{ color: "#6b7280" }}>
            Click Connect to authorize via OAuth. You must first create a developer app on each platform and add the credentials to <code style={{ color: "#a78bfa" }}>.env.local</code>.
          </p>
          <div className="flex flex-col gap-3">
            {platforms.map((p) => (
              <div key={p.key}>
                <div className="flex items-center justify-between p-3 rounded-lg" style={{ background: "#1a1a27" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
                      style={{ background: `${p.color}20`, color: p.color }}>
                      {p.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{p.name}</div>
                      <div className="text-xs flex items-center gap-1" style={{ color: connections[p.key] ? "#34d399" : "#6b7280" }}>
                        <span className="w-1.5 h-1.5 rounded-full inline-block"
                          style={{ background: connections[p.key] ? "#34d399" : "#6b7280" }} />
                        {connections[p.key] ? "Connected" : "Not connected"}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {connections[p.key] ? (
                      <button className="btn-secondary text-xs py-1 px-3" onClick={() => disconnect(p.key)}>
                        Disconnect
                      </button>
                    ) : (
                      <a href={p.connectUrl} className="btn-primary text-xs py-1 px-3" style={{ textDecoration: "none" }}>
                        Connect
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-xs mt-1 ml-1" style={{ color: "#4b5563" }}>
                  ⚠ {p.requiresNote}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* API Keys Setup Guide */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Key size={14} color="#a78bfa" />
            API Keys Setup Guide
          </h2>
          <div className="flex flex-col gap-3">
            {[
              {
                label: "Anthropic (Claude) — Required",
                desc: "Powers all AI features: plans, content, monitoring",
                env: "ANTHROPIC_API_KEY",
                link: "https://console.anthropic.com",
                linkLabel: "console.anthropic.com",
                required: true,
              },
              {
                label: "OpenAI (DALL-E) — Optional",
                desc: "AI image generation for your posts",
                env: "OPENAI_API_KEY",
                link: "https://platform.openai.com/api-keys",
                linkLabel: "platform.openai.com",
                required: false,
              },
              {
                label: "Meta App — For Instagram",
                desc: "META_APP_ID, META_APP_SECRET, META_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID",
                env: "META_APP_ID",
                link: "https://developers.facebook.com/apps",
                linkLabel: "developers.facebook.com",
                required: false,
              },
              {
                label: "X Developer App — For Twitter/X",
                desc: "X_CLIENT_ID, X_CLIENT_SECRET, X_ACCESS_TOKEN",
                env: "X_CLIENT_ID",
                link: "https://developer.twitter.com/en/portal/dashboard",
                linkLabel: "developer.twitter.com",
                required: false,
              },
              {
                label: "LinkedIn Developer App — For LinkedIn",
                desc: "LINKEDIN_CLIENT_ID, LINKEDIN_CLIENT_SECRET",
                env: "LINKEDIN_CLIENT_ID",
                link: "https://www.linkedin.com/developers/apps",
                linkLabel: "linkedin.com/developers",
                required: false,
              },
            ].map((item) => (
              <div key={item.env} className="p-3 rounded-lg" style={{ background: "#1a1a27" }}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="text-xs font-medium text-white">{item.label}</span>
                  <span className="badge text-xs" style={{
                    background: item.required ? "#7c3aed20" : "#1e1e2e",
                    color: item.required ? "#a78bfa" : "#6b7280",
                  }}>
                    {item.required ? "Required" : "Optional"}
                  </span>
                </div>
                <p className="text-xs mb-1" style={{ color: "#6b7280" }}>{item.desc}</p>
                <a href={item.link} target="_blank" rel="noopener noreferrer"
                  className="text-xs flex items-center gap-1" style={{ color: "#60a5fa" }}>
                  <ExternalLink size={10} /> {item.linkLabel}
                </a>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg" style={{ background: "#0d0d14", border: "1px solid #2d2d3d" }}>
            <p className="text-xs font-medium text-white mb-1">Add keys to your <code style={{ color: "#a78bfa" }}>.env.local</code> file:</p>
            <pre className="text-xs leading-relaxed" style={{ color: "#6b7280", fontFamily: "monospace" }}>
{`ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
META_APP_ID=...
X_CLIENT_ID=...
LINKEDIN_CLIENT_ID=...
NEXT_PUBLIC_APP_URL=http://localhost:3000`}
            </pre>
          </div>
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
                  className="w-10 h-5 rounded-full transition-all relative flex-shrink-0"
                  style={{ background: form[n.key as keyof typeof form] ? "#7c3aed" : "#2d2d3d" }}>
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

export default function SettingsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-white">Loading...</div>}>
      <SettingsContent />
    </Suspense>
  );
}
