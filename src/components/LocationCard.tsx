"use client";

import { Map, MapPin, Phone } from "lucide-react";
import { business } from "@/content/business";
import { useLanguage } from "@/context/LanguageContext";
import { Hours } from "./Hours";

export function LocationCard() {
  const { t } = useLanguage();

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="poster-panel">
        <h3 className="hand-underline font-accent text-4xl uppercase text-cream">{t.common.address}</h3>
        <div className="mt-4 space-y-2 text-cream/95">
          <p className="flex gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-cream" aria-hidden="true" />
            <span>{business.addressLines.join(", ")}</span>
          </p>
          <p className="flex gap-3">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-yellow" aria-hidden="true" />
            <a className="font-bold underline decoration-cream/40 underline-offset-4 hover:text-yellow" href={`tel:${business.phone.replace(/[^0-9]/g, "")}`}>
              {business.phone}
            </a>
          </p>
        </div>
        <div className="mt-7">
          <h4 className="hand-underline font-accent mb-5 text-3xl uppercase text-cream">{t.common.directions}</h4>
          <div className="grid gap-3 sm:grid-cols-2">
            <a className="map-choice" href={business.appleMapsLink} target="_blank" rel="noreferrer">
              <Map className="h-5 w-5" aria-hidden="true" />
              {t.common.appleMaps}
            </a>
            <a className="map-choice" href={business.googleMapsLink} target="_blank" rel="noreferrer">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              {t.common.googleMaps}
            </a>
          </div>
          <a
            className="action-button mt-4"
            href={`tel:${business.phone.replace(/[^0-9]/g, "")}`}
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {t.common.call}
          </a>
        </div>
      </div>
      <div className="poster-panel">
        <Hours />
      </div>
    </div>
  );
}
