import type { Metadata } from "next";
import HomePageClient from "@/components/pages/HomePageClient";

export const metadata: Metadata = {
  title: "Vico's Tacos | Street Tacos in Alpharetta, GA",
  description:
    "Authentic street tacos, bold flavors, and late-night energy served fresh from Vico's Tacos in Alpharetta, Georgia.",
  openGraph: {
    title: "Vico's Tacos | Street Tacos in Alpharetta, GA",
    description:
      "Authentic street tacos, bold flavors, and late-night energy served fresh from Vico's Tacos in Alpharetta, Georgia.",
  },
};

export default function Home() {
  return <HomePageClient />;
}
