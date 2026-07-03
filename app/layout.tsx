import type { Metadata } from "next";
import { Big_Shoulders_Display, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Big_Shoulders_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fittex-gym.example.com"),
  title: {
    default: "FITTEX — Elite Strength & Performance Gym",
    template: "%s | FITTEX",
  },
  description:
    "FITTEX is a premium strength and performance gym. Certified coaches, modern equipment, and programs built around your numbers — not guesswork.",
  keywords: [
    "gym",
    "bodybuilding",
    "personal training",
    "strength training",
    "fitness club",
  ],
  openGraph: {
    title: "FITTEX — Elite Strength & Performance Gym",
    description:
      "Certified coaches, modern equipment, and programs built around your numbers.",
    type: "website",
    locale: "en_US",
    siteName: "FITTEX",
  },
  twitter: {
    card: "summary_large_image",
    title: "FITTEX — Elite Strength & Performance Gym",
    description:
      "Certified coaches, modern equipment, and programs built around your numbers.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-base text-white font-body antialiased selection:bg-accent selection:text-black">
        {children}
      </body>
    </html>
  );
}
