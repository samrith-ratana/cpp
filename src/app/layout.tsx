import type { Metadata } from "next";
import type { Viewport } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Kantumruy_Pro,
  Moul,
  Noto_Serif_Khmer,
} from "next/font/google";
import "./globals.css";

const moul = Moul({
  subsets: ["khmer", "latin"],
  weight: "400",
  display: "swap",
  variable: "--font-moul",
});

const notoSerifKhmer = Noto_Serif_Khmer({
  subsets: ["khmer", "latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-noto-khmer",
});

const kantumruy = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-kantumruy",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-great-vibes",
});

export const metadata: Metadata = {
  title: "សំរិទ្ធ រតនា & រាជ្យ ពៅរដ្ឋា | The Wedding Celebration",
  description:
    "លិខិតអញ្ជើញពិធីអាពាហ៍ពិពាហ៍ សំរិទ្ធ រតនា និង រាជ្យ ពៅរដ្ឋា ថ្ងៃទី ២៥ ខែកុម្ភៈ ឆ្នាំ ២០២៧។ Join Ratana and Rotha to celebrate their wedding on February 25, 2027.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    locale: "km_KH",
    alternateLocale: "en_US",
    siteName: "Ratana & Rotha — The Wedding Celebration",
    title: "សំរិទ្ធ រតនា & រាជ្យ ពៅរដ្ឋា | The Wedding Celebration",
    description:
      "សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការនៅថ្ងៃទី ២៥ ខែកុម្ភៈ ឆ្នាំ ២០២៧។ Join us on February 25, 2027.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ratana & Rotha | The Wedding Celebration",
    description: "សូមចូលរួមពិធីមង្គលការនៅថ្ងៃទី ២៥ ខែកុម្ភៈ ឆ្នាំ ២០២៧។",
  },
};

export const viewport: Viewport = {
  themeColor: "#f9f3e9",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="km"
      className={`${moul.variable} ${notoSerifKhmer.variable} ${kantumruy.variable} ${cormorant.variable} ${greatVibes.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
