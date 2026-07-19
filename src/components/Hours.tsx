"use client";

import { business } from "@/content/business";
import { useLanguage } from "@/context/LanguageContext";

export function Hours() {
  const { language, t } = useLanguage();

  return (
    <section aria-labelledby="hours-heading">
      <h3 id="hours-heading" className="hand-underline font-accent mb-5 text-4xl uppercase text-cream">
        {t.common.hours}
      </h3>
      <div className="space-y-0">
        {business.hours.map((row) => (
          <div
            key={row.day.en}
            className="grid grid-cols-[1fr_auto] gap-4 border-b border-cream/10 py-2.5 last:border-b-0"
          >
            <span className="font-bold text-cream">{row.day[language]}</span>
            <span className={row.closed ? "text-sm font-black uppercase text-yellow" : "text-cream/95"}>
              {row.hours[language]}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
