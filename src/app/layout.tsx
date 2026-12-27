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
  title: "សំរិទ្ធ រតនា ❤️ រាជ្យ ពៅរដ្ឋា — សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ • ថ្ងៃទី ២៥ ខែកុម្ភៈ ឆ្នាំ ២០២៧",
  description:
    "សំរិទ្ធ រតនា ❤️ រាជ្យ ពៅរដ្ឋា — សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ • ថ្ងៃទី ២៥ ខែកុម្ភៈ ឆ្នាំ ២០២៧",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    locale: "km_KH",
    alternateLocale: "en_US",
    siteName: "សំរិទ្ធ រតនា ❤️ រាជ្យ ពៅរដ្ឋា",
    title: "សំរិទ្ធ រតនា ❤️ រាជ្យ ពៅរដ្ឋា — សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ • ថ្ងៃទី ២៥ ខែកុម្ភៈ ឆ្នាំ ២០២៧",
    description: "សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ • ថ្ងៃទី ២៥ ខែកុម្ភៈ ឆ្នាំ ២០២៧",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "សំរិទ្ធ រតនា ❤️ រាជ្យ ពៅរដ្ឋា — សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ • ថ្ងៃទី ២៥ ខែកុម្ភៈ ឆ្នាំ ២០២៧",
    description: "សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ • ថ្ងៃទី ២៥ ខែកុម្ភៈ ឆ្នាំ ២០២៧",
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
