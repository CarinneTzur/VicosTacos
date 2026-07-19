"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/types/content";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage } = useLanguage();
  const options: { value: Language; label: string }[] = [
    { value: "en", label: "ENG" },
    { value: "es", label: "ESP" },
  ];

  return (
    <div
      className={`inline-flex border-2 border-red bg-ink p-1 ${compact ? "text-xs" : "text-sm"}`}
      role="group"
      aria-label="Select language / Seleccionar idioma"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setLanguage(option.value)}
          aria-pressed={language === option.value}
          className={`px-3 py-1 font-black tracking-wide transition ${
            language === option.value
              ? "bg-red text-cream"
              : "text-cream hover:bg-teal hover:text-ink"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
