export type Language = "en" | "es";

export type LocalizedString = Record<Language, string>;

export interface BusinessHour {
  day: LocalizedString;
  hours: LocalizedString;
  closed?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface BusinessInfo {
  name: string;
  addressLines: string[];
  phone: string;
  eventEmail: string;
  eventPhone: string;
  mapLink: string;
  appleMapsLink: string;
  googleMapsLink: string;
  hours: BusinessHour[];
  socialLinks: SocialLink[];
  images: Record<string, string>;
}

export interface MenuItem {
  id: string;
  category: string;
  name: LocalizedString;
  description?: LocalizedString;
  price?: string;
  image?: string;
  featured?: boolean;
  dietaryTags?: string[];
}

export interface MenuCategory {
  id: string;
  title: LocalizedString;
  description?: LocalizedString;
}

export interface Filling {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
}

export interface NavItem {
  href: string;
  label: LocalizedString;
}
