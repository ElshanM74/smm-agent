"use client";
import { useState } from "react";
import { FileText, Sparkles, Download, ChevronRight } from "lucide-react";

const GOALS = ["Brand Awareness", "Lead Generation", "Sales", "Community Building", "Product Launch"];
const INDUSTRIES = ["Technology", "E-commerce", "Healthcare", "Food & Beverage", "Fashion", "Finance", "Education", "Real Estate"];
const DURATIONS = ["1 Month", "3 Months", "6 Months", "12 Months"];
const PLATFORMS = ["Instagram", "X (Twitter)", "LinkedIn"];

export default function PlanPage() {
  const [form, setForm] = useState({
    brand: "",
    industry: "",
    goal: "",
    audience: "",
    duration: "3 Months",
    platforms: ["Instagram", "X (Twitter)", "LinkedIn"],
    budget: "",
    competitors: "",
  });
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function togglePlatform(p: string) {
    setForm((f) => ({
      ...f,
      platforms: f.platforms.includes(p) ? f.platforms.filter((x) => x !== p) : [...f.platforms, p],
    }));
  }

  async function generate() {
    if (!form.brand || !form.industry || !form.goal) {
      setError("Please fill in Brand Name, Industry, and Goal.");
      return;
    }
    setError("");
    setLoading(true);
    setPlan("");
    try {
      const res = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(await res.text());
      const reader = res.body?.getReader();
      if (!reader) throw new Error("No stream");
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setPlan((p) => p + decoder.decode(value));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to generate plan");
    } finally {
      setLoading(false);
    }
  }

  function download() {
    const blob = new Blob([plan], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `marketing-plan-${form.brand || "brand"}.txt`;
    a.click();
  }

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <FileText size={22} color="#a78bfa" />
          Marketing Plan Generator
        </h1>
        <p style={{ color: "#6b7280" }} className="text-sm">
          Describe your brand and let AI build a comprehensive marketing strategy.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Form */}
        <div className="flex flex-col gap-4">
          <div className="card p-5 flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-white">Brand Details</h2>

            <div>
              <label className="label">Brand / Company Name *</label>
              <input className="input" placeholder="e.g. Acme Corp" value={form.brand}
                onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))} />
            </div>

            <div>
              <label className="label">Industry *</label>
              <select className="select" value={form.industry}
                onChange={(e) => setForm((f) => ({ ...f, industry: e.target.value }))}>
                <option value="">Select industry</option>
                {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
              </select>
            </div>

            <div>
              <label className="label">Primary Goal *</label>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((g) => (
                  <button key={g}
                    className="text-xs px-3 py-1.5 rounded-full border transition-all"
                    style={{
                      background: form.goal === g ? "#7c3aed20" : "#1a1a27",
                      borderColor: form.goal === g ? "#7c3aed" : "#2d2d3d",
                      color: form.goal === g ? "#a78bfa" : "#9ca3af",
                    }}
                    onClick={() => setForm((f) => ({ ...f, goal: g }))}>
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">Target Audience</label>
              <input className="input" placeholder="e.g. Millennials interested in fitness, ages 25-35"
                value={form.audience} onChange={(e) => setForm((f) => ({ ...f, audience: e.target.value }))} />
            </div>

            <div>
              <label className="label">Plan Duration</label>
              <div className="flex gap-2 flex-wrap">
                {DURATIONS.map((d) => (
                  <button key={d}
                    className="text-xs px-3 py-1.5 rounded-full border transition-all"
                    style={{
                      background: form.duration === d ? "#7c3aed20" : "#1a1a27",
                      borderColor: form.duration === d ? "#7c3aed" : "#2d2d3d",
                      color: form.duration === d ? "#a78bfa" : "#9ca3af",
                    }}
                    onClick={() => setForm((f) => ({ ...f, duration: d }))}>
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">Platforms</label>
              <div className="flex gap-2">
                {PLATFORMS.map((p) => (
                  <button key={p}
                    className="text-xs px-3 py-1.5 rounded-full border transition-all"
                    style={{
                      background: form.platforms.includes(p) ? "#7c3aed20" : "#1a1a27",
                      borderColor: form.platforms.includes(p) ? "#7c3aed" : "#2d2d3d",
                      color: form.platforms.includes(p) ? "#a78bfa" : "#9ca3af",
                    }}
                    onClick={() => togglePlatform(p)}>
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">Monthly Budget (optional)</label>
              <input className="input" placeholder="e.g. $5,000" value={form.budget}
                onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))} />
            </div>

            <div>
              <label className="label">Main Competitors (optional)</label>
              <input className="input" placeholder="e.g. CompetitorA, CompetitorB" value={form.competitors}
                onChange={(e) => setForm((f) => ({ ...f, competitors: e.target.value }))} />
            </div>

            {error && <p className="text-sm" style={{ color: "#f87171" }}>{error}</p>}

            <button className="btn-primary w-full justify-center" onClick={generate} disabled={loading}>
              <Sparkles size={15} />
              {loading ? "Generating Plan..." : "Generate Marketing Plan"}
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Generated Plan</h2>
            {plan && (
              <button className="btn-secondary text-xs py-1.5 px-3" onClick={download}>
                <Download size={13} />
                Download
              </button>
            )}
          </div>
          <div className="card p-5 min-h-96" style={{ minHeight: "520px" }}>
            {!plan && !loading && (
              <div className="flex flex-col items-center justify-center h-full gap-3 py-16">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#7c3aed20" }}>
                  <FileText size={22} color="#a78bfa" />
                </div>
                <p className="text-sm text-center" style={{ color: "#6b7280" }}>
                  Fill in your brand details and click<br />
                  <span style={{ color: "#a78bfa" }}>Generate Marketing Plan</span>
                </p>
              </div>
            )}
            {loading && !plan && (
              <div className="flex flex-col gap-3 p-2">
                {[80, 60, 90, 50, 70].map((w, i) => (
                  <div key={i} className="skeleton h-4" style={{ width: `${w}%` }} />
                ))}
              </div>
            )}
            {plan && (
              <div className="prose prose-invert max-w-none overflow-auto" style={{ maxHeight: "520px" }}>
                <pre className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#d1d5db", fontFamily: "inherit" }}>
                  {plan}
                  {loading && <span className="typing-indicator" />}
                </pre>
              </div>
            )}
          </div>

          {plan && !loading && (
            <div className="card p-4">
              <p className="text-xs font-medium text-white mb-2">Next Steps</p>
              <div className="flex flex-col gap-1.5">
                {["Create content based on this plan", "Schedule your first week of posts", "Set up analytics tracking"].map((s) => (
                  <div key={s} className="flex items-center gap-2 text-xs" style={{ color: "#9ca3af" }}>
                    <ChevronRight size={12} color="#7c3aed" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
