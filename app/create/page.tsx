"use client";
import { useState } from "react";
import { Sparkles, Copy, RefreshCw, Image as ImageIcon } from "lucide-react";

type Platform = "instagram" | "x" | "linkedin";

const TONES = ["Professional", "Casual", "Funny", "Inspirational", "Educational", "Promotional"];
const CONTENT_TYPES = ["Regular Post", "Story", "Reel / Short Video", "Carousel", "Poll", "Event Announcement"];

const platformConfig: Record<Platform, { label: string; color: string; maxChars: number; icon: React.ReactNode }> = {
  instagram: { label: "Instagram", color: "#e1306c", maxChars: 2200, icon: <span className="text-xs font-bold">IG</span> },
  x: { label: "X (Twitter)", color: "#1da1f2", maxChars: 280, icon: <span className="text-xs font-bold">𝕏</span> },
  linkedin: { label: "LinkedIn", color: "#0077b5", maxChars: 3000, icon: <span className="text-xs font-bold">in</span> },
};

interface GeneratedContent {
  caption: string;
  hashtags: string;
  imagePrompt: string;
  imageUrl?: string;
}

export default function CreatePage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [form, setForm] = useState({
    topic: "",
    tone: "Professional",
    contentType: "Regular Post",
    brand: "",
    keywords: "",
  });
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  async function generate() {
    if (!form.topic) { setError("Please enter a topic."); return; }
    setError("");
    setLoading(true);
    setContent(null);
    try {
      const res = await fetch("/api/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, platform }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setContent(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to generate content");
    } finally {
      setLoading(false);
    }
  }

  async function generateImage() {
    if (!content?.imagePrompt) return;
    setImageLoading(true);
    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: content.imagePrompt, platform }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setContent((c) => c ? { ...c, imageUrl: data.url } : c);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to generate image");
    } finally {
      setImageLoading(false);
    }
  }

  function copyText(text: string, key: string) {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 2000);
  }

  const cfg = platformConfig[platform];

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <Sparkles size={22} color="#f472b6" />
          Content Creator
        </h1>
        <p style={{ color: "#6b7280" }} className="text-sm">
          Generate platform-optimized posts, captions, hashtags, and image prompts with AI.
        </p>
      </div>

      {/* Platform Selector */}
      <div className="flex gap-3 mb-6">
        {(Object.entries(platformConfig) as [Platform, typeof platformConfig[Platform]][]).map(([key, cfg]) => (
          <button key={key}
            onClick={() => setPlatform(key)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all"
            style={{
              background: platform === key ? `${cfg.color}15` : "#1a1a27",
              borderColor: platform === key ? cfg.color : "#2d2d3d",
              color: platform === key ? cfg.color : "#9ca3af",
            }}>
            {cfg.icon}
            {cfg.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Form */}
        <div className="card p-5 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-white">Content Settings</h2>

          <div>
            <label className="label">Topic / What to post about *</label>
            <textarea className="input" rows={3}
              placeholder="e.g. Announcing our summer sale with 30% off all products..."
              value={form.topic}
              onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))} />
          </div>

          <div>
            <label className="label">Content Type</label>
            <select className="select" value={form.contentType}
              onChange={(e) => setForm((f) => ({ ...f, contentType: e.target.value }))}>
              {CONTENT_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className="label">Tone</label>
            <div className="flex flex-wrap gap-2">
              {TONES.map((t) => (
                <button key={t}
                  onClick={() => setForm((f) => ({ ...f, tone: t }))}
                  className="text-xs px-3 py-1.5 rounded-full border transition-all"
                  style={{
                    background: form.tone === t ? "#db277720" : "#1a1a27",
                    borderColor: form.tone === t ? "#db2777" : "#2d2d3d",
                    color: form.tone === t ? "#f472b6" : "#9ca3af",
                  }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Brand Name (optional)</label>
            <input className="input" placeholder="e.g. Acme Corp"
              value={form.brand} onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))} />
          </div>

          <div>
            <label className="label">Keywords / Focus Points (optional)</label>
            <input className="input" placeholder="e.g. sale, discount, limited time"
              value={form.keywords} onChange={(e) => setForm((f) => ({ ...f, keywords: e.target.value }))} />
          </div>

          {error && <p className="text-sm" style={{ color: "#f87171" }}>{error}</p>}

          <button className="btn-primary w-full justify-center" onClick={generate} disabled={loading}>
            <Sparkles size={15} />
            {loading ? "Generating..." : `Generate ${cfg.label} Content`}
          </button>
        </div>

        {/* Output */}
        <div className="flex flex-col gap-4">
          {!content && !loading && (
            <div className="card flex items-center justify-center" style={{ minHeight: "400px" }}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: "#db277720" }}>
                  <Sparkles size={22} color="#f472b6" />
                </div>
                <p className="text-sm" style={{ color: "#6b7280" }}>
                  Fill in the form and generate<br />your content
                </p>
              </div>
            </div>
          )}

          {loading && (
            <div className="card p-5 flex flex-col gap-4" style={{ minHeight: "400px" }}>
              {[90, 70, 100, 60, 80].map((w, i) => (
                <div key={i} className="skeleton h-4" style={{ width: `${w}%` }} />
              ))}
            </div>
          )}

          {content && !loading && (
            <>
              {/* Caption */}
              <div className="card p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-white">Caption</span>
                  <div className="flex gap-2">
                    <span className="text-xs" style={{ color: content.caption.length > cfg.maxChars ? "#f87171" : "#6b7280" }}>
                      {content.caption.length}/{cfg.maxChars}
                    </span>
                    <button onClick={() => copyText(content.caption, "caption")} className="btn-secondary text-xs py-1 px-2">
                      <Copy size={11} />
                      {copied === "caption" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#d1d5db" }}>{content.caption}</p>
              </div>

              {/* Hashtags */}
              <div className="card p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-white">Hashtags</span>
                  <button onClick={() => copyText(content.hashtags, "hashtags")} className="btn-secondary text-xs py-1 px-2">
                    <Copy size={11} />
                    {copied === "hashtags" ? "Copied!" : "Copy"}
                  </button>
                </div>
                <p className="text-sm" style={{ color: "#a78bfa" }}>{content.hashtags}</p>
              </div>

              {/* Image Section */}
              <div className="card p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-white">AI Image</span>
                  <button onClick={generateImage} disabled={imageLoading} className="btn-secondary text-xs py-1 px-2">
                    {imageLoading ? <RefreshCw size={11} className="animate-spin" /> : <ImageIcon size={11} />}
                    {imageLoading ? "Generating..." : "Generate Image"}
                  </button>
                </div>
                <p className="text-xs mb-3" style={{ color: "#6b7280" }}>
                  <span className="font-medium" style={{ color: "#9ca3af" }}>Prompt: </span>
                  {content.imagePrompt}
                </p>
                {content.imageUrl ? (
                  <img src={content.imageUrl} alt="Generated" className="w-full rounded-lg" style={{ maxHeight: "240px", objectFit: "cover" }} />
                ) : (
                  <div className="rounded-lg flex items-center justify-center" style={{ background: "#1a1a27", height: "140px" }}>
                    <div className="text-center">
                      <ImageIcon size={24} color="#4b5563" />
                      <p className="text-xs mt-1" style={{ color: "#4b5563" }}>Click &quot;Generate Image&quot;</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button className="btn-primary flex-1 justify-center" onClick={generate}>
                  <RefreshCw size={13} />
                  Regenerate
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
