"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { business } from "@/content/business";
import { useLanguage } from "@/context/LanguageContext";
import { ButtonLink } from "@/components/Buttons";
import { DecorativePanel } from "@/components/DecorativePanel";
import { SectionHeading } from "@/components/SectionHeading";

export default function OurStoryPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden py-20">
        <Image src={business.images.wrestlers} alt="" fill priority className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-navy/86" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <h1 className="font-display text-6xl font-black uppercase leading-none text-cream text-shadow-red sm:text-7xl">
              {t.story.heading}
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-cream/86">{t.story.intro}</p>
          </div>
          <div className="relative min-h-[300px]">
            <Image src={business.images.wrestlerOne} alt="Luchador artwork" fill className="object-contain drop-shadow-2xl" />
          </div>
        </div>
        <div className="hand-divider mt-14" />
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <DecorativePanel image={business.images.skull}>
          <Image src={business.images.logo} alt="Vico's Tacos" width={380} height={190} className="mx-auto" />
        </DecorativePanel>
        <div className="space-y-6 text-lg leading-9 text-cream/86">
          {t.story.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-cream py-16 text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl font-black uppercase sm:text-6xl">{t.story.valuesTitle}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.story.values.map((value, index) => (
              <div key={value} className="border-2 border-ink bg-cream p-5">
                <p className="text-sm font-black text-red">0{index + 1}</p>
                <h3 className="mt-3 font-display text-2xl font-black uppercase">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="relative min-h-[360px] overflow-hidden border-2 border-red">
          <Image src={business.images.truck} alt="Vico's Tacos food truck wrap artwork" fill className="object-cover" />
        </div>
        <div className="self-center">
          <SectionHeading title={t.story.truckTitle} copy={t.story.truckCopy} />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/menu">
              {t.common.viewMenu}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/book-us" variant="action">{t.common.bookTruck}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
