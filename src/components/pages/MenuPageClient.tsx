"use client";

import Image from "next/image";
import { business } from "@/content/business";
import { fillings, menuCategories, menuItems } from "@/content/menu";
import { useLanguage } from "@/context/LanguageContext";
import { MenuCard } from "@/components/MenuCard";
import { RatingBadge } from "@/components/RatingBadge";
import { SectionHeading } from "@/components/SectionHeading";

export default function MenuPage() {
  const { language, t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-red py-20">
        <Image src={business.images.backgroundTwo} alt="" fill priority className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-ink/86" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t.menu.heading} copy={t.menu.subtitle} align="center" tone="dark" />
          <div className="mt-8 flex justify-center">
            <RatingBadge compact />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="poster-panel">
          <h2 className="font-accent text-4xl uppercase text-cream">{t.menu.fillingsTitle}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {fillings.map((filling) => (
              <div key={filling.id} className="border border-cream/15 bg-ink/35 p-4">
                <p className="font-black uppercase text-yellow">{filling.name[language]}</p>
                <p className="mt-1 text-sm leading-6 text-cream/95">{filling.description[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-14 px-4 pb-16 sm:px-6 lg:px-8">
        {menuCategories.map((category) => {
          const items = menuItems.filter((item) => item.category === category.id);
          return (
            <div key={category.id}>
              <div className="mb-7 flex items-center gap-4">
                <h2 className="hand-underline font-display text-4xl font-black uppercase text-ink text-shadow-cream">
                  {category.title[language]}
                </h2>
                <div className="h-1 flex-1 bg-red" />
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} compact={!item.image} />
                ))}
              </div>
            </div>
          );
        })}
        <p className="border-2 border-navy bg-navy p-4 text-center font-bold text-cream">
          {t.common.availability}
        </p>
      </section>
    </>
  );
}
