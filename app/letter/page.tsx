"use client";
import { useState } from "react";
import { ScrollText } from "lucide-react";
import { letters, type Locale } from "@/lib/letter";

const localeConfig: { key: Locale; label: string }[] = [
  { key: "ru", label: "Русский" },
  { key: "en", label: "English" },
];

export default function LetterPage() {
  const [locale, setLocale] = useState<Locale>("ru");
  const letter = letters[locale];

  return (
    <div className="p-8 max-w-3xl">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <ScrollText size={22} color="#a78bfa" />
            {locale === "ru" ? "Письмо" : "Letter"}
          </h1>
          <p style={{ color: "#6b7280" }} className="text-sm">
            {locale === "ru"
              ? "Обращение к тем, кто рядом с искусственным интеллектом."
              : "An open letter to those standing next to artificial intelligence."}
          </p>
        </div>

        {/* Language toggle */}
        <div className="flex gap-2 shrink-0">
          {localeConfig.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setLocale(key)}
              className="text-xs px-3 py-1.5 rounded-full border transition-all"
              style={{
                background: locale === key ? "#7c3aed20" : "#1a1a27",
                borderColor: locale === key ? "#7c3aed" : "#2d2d3d",
                color: locale === key ? "#a78bfa" : "#9ca3af",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Letter body */}
      <article className="card p-8">
        <h2 className="text-xl font-bold text-white mb-6 leading-snug">
          {letter.title}
        </h2>

        <div className="flex flex-col gap-4">
          {letter.intro.map((p, i) => (
            <p key={i} className="text-[0.95rem] leading-[1.8]" style={{ color: "#d1d5db" }}>
              {p}
            </p>
          ))}
        </div>

        {letter.sections.map((section, i) => (
          <section key={i} className="mt-8">
            <h3 className="text-base font-semibold mb-3" style={{ color: "#f472b6" }}>
              {section.heading}
            </h3>
            <div className="flex flex-col gap-4">
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-[0.95rem] leading-[1.8]" style={{ color: "#d1d5db" }}>
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}

        <hr className="my-8" style={{ borderColor: "#1e1e2e" }} />

        <p className="text-[0.95rem] italic" style={{ color: "#9ca3af" }}>
          {letter.signature}
        </p>
      </article>
    </div>
  );
}
