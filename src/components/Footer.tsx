"use client";

import Image from "next/image";
import Link from "next/link";
import { Camera, Music2, Share2 } from "lucide-react";
import { business, navItems } from "@/content/business";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";
import { Hours } from "./Hours";

const icons = { TikTok: Music2, Instagram: Camera, Facebook: Share2 };

export function Footer() {
  const { language, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-red bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:px-8">
        <div>
          <Image src={business.images.logo} alt="Vico's Tacos" width={260} height={130} className="h-20 w-auto" />
          <p className="mt-4 max-w-sm text-cream/78">{business.addressLines.join(", ")}</p>
          <p className="mt-3">
            <a className="font-bold text-teal hover:text-yellow" href={`tel:${business.phone.replace(/[^0-9]/g, "")}`}>
              {business.phone}
            </a>
          </p>
          <div className="mt-5">
            <LanguageToggle />
          </div>
        </div>
        <div>
          <h2 className="hand-underline font-accent mb-5 text-4xl uppercase text-cream">{t.common.social}</h2>
          <div className="flex gap-3">
            {business.socialLinks.map((social) => {
              const Icon = icons[social.label as keyof typeof icons];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-11 w-11 items-center justify-center border-2 border-teal text-cream transition hover:bg-teal hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow"
                >
                  <Icon aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <nav className="mt-6 grid gap-2" aria-label="Footer navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="font-bold text-cream/82 hover:text-teal">
                {item.label[language]}
              </Link>
            ))}
          </nav>
        </div>
        <Hours />
      </div>
      <div className="border-t border-cream/10 px-4 py-5 text-center text-sm text-cream/65">
        Copyright {year} {"Vico's Tacos"}. {t.common.rights}
      </div>
    </footer>
  );
}
