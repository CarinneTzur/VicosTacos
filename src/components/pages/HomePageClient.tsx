"use client";

import Image from "next/image";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { business } from "@/content/business";
import { menuItems } from "@/content/menu";
import { useLanguage } from "@/context/LanguageContext";
import { ButtonLink } from "@/components/Buttons";
import { DecorativePanel } from "@/components/DecorativePanel";
import { LocationCard } from "@/components/LocationCard";
import { MenuCard } from "@/components/MenuCard";
import { RatingBadge } from "@/components/RatingBadge";
import { SectionHeading } from "@/components/SectionHeading";

export default function Home() {
  const { t } = useLanguage();
  const favorites = menuItems.filter((item) => item.featured).slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-red">
        <Image src={business.images.backgroundOne} alt="" fill priority className="object-cover opacity-[0.18]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-navy/92" />
        <div className="relative mx-auto grid min-h-[calc(100svh-88px)] w-full max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div className="min-w-0">
            <p className="font-accent mb-4 inline-flex max-w-full border-2 border-teal px-3 py-2 text-base uppercase leading-tight text-teal sm:px-4 sm:text-lg">
              {t.home.eyebrow}
            </p>
            <Image src={business.images.logo} alt="Vico's Tacos" width={760} height={380} priority className="mb-6 h-auto w-full max-w-[22rem] sm:mb-7 sm:max-w-2xl" />
            <h1 className="font-display max-w-full break-words text-[2.65rem] font-black uppercase leading-none text-cream text-shadow-red sm:text-7xl">
              {t.home.heading}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/86 sm:text-xl sm:leading-9">{t.home.intro}</p>
            <div className="mt-6">
              <RatingBadge />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/menu" className="w-full sm:w-auto">
                {t.common.viewMenu}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#find-the-truck" variant="secondary" className="w-full sm:w-auto">
                {t.home.findTitle}
              </ButtonLink>
              <ButtonLink href="/book-us" variant="actionCompact" className="w-full sm:w-auto">
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
                {t.common.bookTruck}
              </ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto min-h-[260px] w-full max-w-[22rem] sm:min-h-[360px] sm:max-w-none">
            <Image src={business.images.truck} alt="Vico's Tacos food truck" fill priority className="object-contain drop-shadow-2xl" />
            <Image src={business.images.skull} alt="" width={150} height={150} className="absolute -right-3 top-4 hidden rotate-12 opacity-85 sm:block" />
          </div>
        </div>
        <div className="hand-divider" />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading title={t.home.favoritesTitle} copy={t.home.favoritesCopy} />
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {favorites.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/menu" variant="secondary">{t.common.viewMenu}</ButtonLink>
        </div>
      </section>

      <section className="bg-cream py-16 text-ink">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="relative min-h-[320px] overflow-hidden">
            <Image src={business.images.wrestlers} alt="Vico's Tacos luchador artwork" fill className="object-contain p-4" />
          </div>
          <div className="self-center">
            <p className="mb-3 text-sm font-black uppercase tracking-wide text-red">{"Vico's Tacos"}</p>
            <h2 className="font-display text-4xl font-black uppercase leading-none sm:text-6xl">{t.home.experienceTitle}</h2>
            <p className="mt-6 text-lg leading-8 text-ink/78">{t.home.experienceCopy}</p>
          </div>
        </div>
      </section>

      <section id="find-the-truck" className="scroll-mt-28 mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading title={t.home.findTitle} />
        <div className="mt-8">
          <LocationCard />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:gap-8 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
        <DecorativePanel image={business.images.wrestlers}>
          <SectionHeading title={t.home.bookTitle} copy={t.home.bookCopy} tone="dark" titleFont="accent" />
          <div className="mt-8">
            <ButtonLink href="/book-us" variant="actionCompact" className="text-lg !font-black">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
              {t.common.bookTruck}
            </ButtonLink>
          </div>
        </DecorativePanel>
        <DecorativePanel image={business.images.skull}>
          <h2 className="hand-underline font-accent mb-5 text-4xl uppercase text-cream">{t.home.socialTitle}</h2>
          <p className="mt-4 leading-7 text-cream/95">{t.home.socialCopy}</p>
          <div className="mt-6 flex items-center gap-3 text-cream">
            <MapPin className="text-yellow" aria-hidden="true" />
            <span className="font-bold">{business.addressLines[1]}</span>
          </div>
        </DecorativePanel>
      </section>
    </>
  );
}
