"use client";

import { useState } from "react";
import { services } from "@/lib/site-config";
import { useLanguage } from "@/lib/language-context";

export default function ServicesMarquee() {
  const { t, lang } = useLanguage();
  const [paused, setPaused] = useState(false);
  const names = services.filter((s) => s.title.es !== "Presupuesto personalizado").map((s) => s.title[lang]);
  const row = [...names, ...names];

  return (
    <div className="marquee relative overflow-hidden border-y border-stone-200 bg-brand-400 py-4">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap" data-paused={paused} aria-hidden="true">
        {row.map((n, i) => (
          <span key={i} className="flex items-center gap-10 text-lg font-bold tracking-tight text-stone-950">
            {n}
            <span className="text-stone-950/40">✦</span>
          </span>
        ))}
      </div>
      {/* Todo lo que se mueve solo debe poder pararse (WCAG 2.2.2) */}
      <div className="absolute inset-y-0 right-0 flex items-center bg-gradient-to-l from-brand-400 from-60% to-transparent pr-3 pl-10 motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? t.services.play : t.services.pause}
          className="flex h-8 w-8 items-center justify-center rounded-full text-stone-950 transition-colors hover:bg-stone-950/10"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
