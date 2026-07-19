import type { Metadata } from "next";
import BookUsPageClient from "@/components/pages/BookUsPageClient";

export const metadata: Metadata = {
  title: "Book Us",
  description:
    "Book Vico's Tacos for private parties, weddings, company events, festivals, school events, community gatherings, and celebrations.",
  openGraph: {
    title: "Book Vico's Tacos",
    description: "Bring the Vico's Tacos food truck to your next event in the Alpharetta area.",
  },
};

export default function BookUsPage() {
  return <BookUsPageClient />;
}
