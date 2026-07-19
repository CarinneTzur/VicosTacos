import type { Metadata } from "next";
import OurStoryPageClient from "@/components/pages/OurStoryPageClient";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn about the street-food energy, bold flavor, artwork, and welcoming experience behind Vico's Tacos.",
  openGraph: {
    title: "Our Story | Vico's Tacos",
    description: "The story and visual spirit behind Vico's Tacos in Alpharetta, Georgia.",
  },
};

export default function OurStoryPage() {
  return <OurStoryPageClient />;
}
