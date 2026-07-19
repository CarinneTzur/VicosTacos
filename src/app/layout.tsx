import type { Metadata } from "next";
import { Archivo, Bungee, Rye } from "next/font/google";
import "./globals.css";
import { business } from "@/content/business";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SkipLink } from "@/components/SkipLink";
import { LanguageProvider } from "@/context/LanguageContext";

const title = "Vico's Tacos | Street Tacos in Alpharetta, GA";
const description =
  "Fresh street tacos, tortas, burritos, quesadillas, and more from Vico's Tacos in Alpharetta, Georgia. View the menu or book the food truck for your next event.";

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bungee",
  display: "swap",
});

const rye = Rye({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-rye",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vicostacos.com"),
  title: {
    default: title,
    template: "%s | Vico's Tacos",
  },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: business.images.logo, width: 1200, height: 630, alt: "Vico's Tacos logo" }],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FoodTruck",
  name: business.name,
  image: business.images.logo,
  telephone: business.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "6415 Atlanta Hwy",
    addressLocality: "Alpharetta",
    addressRegion: "GA",
    postalCode: "30004",
    addressCountry: "US",
  },
  servesCuisine: ["Mexican", "Street tacos"],
  openingHoursSpecification: business.hours
    .filter((hour) => !hour.closed)
    .map((hour) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hour.day.en,
      opens: "17:00",
      closes: hour.day.en === "Sunday" ? "22:00" : "23:00",
    })),
  url: "https://vicostacos.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bungee.variable} ${rye.variable} ${archivo.variable}`}>
      <body>
        <LanguageProvider>
          <SkipLink />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </LanguageProvider>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
