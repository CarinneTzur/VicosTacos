import type { Metadata } from "next";
import MenuPageClient from "@/components/pages/MenuPageClient";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "View the Vico's Tacos menu with tacos, tortas, burritos, quesadillas, nachos, volcanes, desserts, and filling options.",
  openGraph: {
    title: "Vico's Tacos Menu",
    description: "Fresh ingredients served daily from Vico's Tacos in Alpharetta, Georgia.",
  },
};

export default function MenuPage() {
  return <MenuPageClient />;
}
