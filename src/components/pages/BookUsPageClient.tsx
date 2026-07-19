"use client";

import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { business } from "@/content/business";
import { useLanguage } from "@/context/LanguageContext";
import { BookingForm } from "@/components/BookingForm";
import { DecorativePanel } from "@/components/DecorativePanel";

export default function BookUsPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-red py-20">
        <Image src={business.images.backgroundOne} alt="" fill priority className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-ink/88" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-4xl font-display text-5xl font-black uppercase leading-none text-cream text-shadow-red sm:text-7xl">
            {t.book.heading}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-9 text-cream/86">{t.book.intro}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
        <aside className="space-y-8">
          <DecorativePanel image={business.images.wrestlerTwo}>
            <h2 className="font-display text-3xl font-black uppercase text-cream">{t.book.eventTypesTitle}</h2>
            <ul className="mt-5 grid gap-3">
              {t.book.eventTypes.map((type) => (
                <li key={type} className="border border-cream/25 bg-ink/28 px-4 py-3 font-bold text-cream/95">
                  {type}
                </li>
              ))}
            </ul>
          </DecorativePanel>
          <DecorativePanel image={business.images.skull}>
            <h2 className="font-display text-3xl font-black uppercase text-cream">{t.book.contactLine}</h2>
            <div className="mt-5 space-y-3 text-cream/95">
              <p className="flex gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-yellow" aria-hidden="true" />
                <a className="font-bold underline decoration-cream/40 underline-offset-4 hover:text-yellow" href={`mailto:${business.eventEmail}`}>{business.eventEmail}</a>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-yellow" aria-hidden="true" />
                <a className="font-bold underline decoration-cream/40 underline-offset-4 hover:text-yellow" href={`tel:${business.eventPhone.replace(/[^0-9]/g, "")}`}>{business.eventPhone}</a>
              </p>
            </div>
          </DecorativePanel>
        </aside>
        <BookingForm />
      </section>
    </>
  );
}
