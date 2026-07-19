import type { BusinessInfo, NavItem } from "@/types/content";

// Update hours, contact information, social links, and image paths here.
export const business: BusinessInfo = {
  name: "Vico's Tacos",
  addressLines: ["6415 Atlanta Hwy", "Alpharetta, GA 30004", "United States"],
  phone: "(404) 845-6475",
  eventEmail: "events@vicostacos.com",
  eventPhone: "(404) 555-0147",
  mapLink:
    "https://www.google.com/maps/dir/?api=1&destination=6415%20Atlanta%20Hwy%2C%20Alpharetta%2C%20GA%2030004",
  appleMapsLink:
    "https://maps.apple.com/?daddr=6415%20Atlanta%20Hwy%2C%20Alpharetta%2C%20GA%2030004&dirflg=d",
  googleMapsLink:
    "https://www.google.com/maps/dir/?api=1&origin=Current%20Location&destination=6415%20Atlanta%20Hwy%2C%20Alpharetta%2C%20GA%2030004&travelmode=driving",
  hours: [
    { day: { en: "Monday", es: "Lunes" }, hours: { en: "Closed", es: "Cerrado" }, closed: true },
    { day: { en: "Tuesday", es: "Martes" }, hours: { en: "Closed", es: "Cerrado" }, closed: true },
    { day: { en: "Wednesday", es: "Miercoles" }, hours: { en: "Closed", es: "Cerrado" }, closed: true },
    { day: { en: "Thursday", es: "Jueves" }, hours: { en: "5:00 PM to 11:00 PM", es: "5:00 PM a 11:00 PM" } },
    { day: { en: "Friday", es: "Viernes" }, hours: { en: "5:00 PM to 11:00 PM", es: "5:00 PM a 11:00 PM" } },
    { day: { en: "Saturday", es: "Sabado" }, hours: { en: "5:00 PM to 11:00 PM", es: "5:00 PM a 11:00 PM" } },
    { day: { en: "Sunday", es: "Domingo" }, hours: { en: "5:00 PM to 10:00 PM", es: "5:00 PM a 10:00 PM" } },
  ],
  socialLinks: [
    { label: "TikTok", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
  ],
  images: {
    logo: "/images/vicosTacos.png",
    truck: "/images/truck.png",
    skull: "/images/skeletonHead1.avif",
    wrestlerOne: "/images/wrestlerOne.avif",
    wrestlerTwo: "/images/wrestlerTwo.avif",
    wrestlers: "/images/wrestlersoneandtwo5.png",
    ourStory: "/images/ourstoryImage.png",
    backgroundOne: "/images/BackgroundImage.avif",
    backgroundTwo: "/images/backgroundImage2.avif",
  },
};

export const navItems: NavItem[] = [
  { href: "/", label: { en: "Home", es: "Inicio" } },
  { href: "/menu", label: { en: "Menu", es: "Menu" } },
  { href: "/our-story", label: { en: "Our Story", es: "Nuestra Historia" } },
  { href: "/book-us", label: { en: "Book Us", es: "Contratanos" } },
];
