import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import "mapbox-gl/dist/mapbox-gl.css";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Toaster } from "sonner";
import PersistentConversionLayer from "@/components/conversion/persistent-conversion-layer";
import EmergencySupportBanner from "@/components/conversion/emergency-support-banner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Strawbury Stays | Greater Manchester Corporate Housing",
  description:
    "Premium serviced homes for corporate teams across Greater Manchester. Faster than hotels, more reliable than Airbnb, with 24/7 human support.",
  keywords: [
    "serviced apartments Manchester",
    "corporate housing",
    "long stay apartments",
    "serviced homes",
    "business accommodation",
    "Strawbury Stays",
  ],
  authors: [{ name: "Strawbury Stays" }],
  creator: "Strawbury Stays",
  publisher: "Strawbury Stays",
  icons: {
    icon: [
      { url: "https://strawburystays.com/wp-content/uploads/2025/04/cropped-Untitled-design-4-1-32x32.png", sizes: "32x32" },
      { url: "https://strawburystays.com/wp-content/uploads/2025/04/cropped-Untitled-design-4-1-192x192.png", sizes: "192x192" },
    ],
    apple: [
      { url: "https://strawburystays.com/wp-content/uploads/2025/04/cropped-Untitled-design-4-1-180x180.png", sizes: "180x180" },
    ],
  },
  openGraph: {
    title: "Strawbury Stays | Greater Manchester Corporate Housing",
    description:
      "Premium serviced homes for corporate teams across Greater Manchester. Faster than hotels, more reliable than Airbnb.",
    url: "https://strawburystays.com",
    siteName: "Strawbury Stays",
    images: [
      {
        url: "https://strawburystays.com/wp-content/uploads/2025/04/strawbury_stays.png",
        width: 1200,
        height: 630,
        alt: "Strawbury Stays",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Strawbury Stays | Greater Manchester Corporate Housing",
    description:
      "Premium serviced homes for corporate teams across Greater Manchester. Faster than hotels, more reliable than Airbnb.",
    images: [
      "https://strawburystays.com/wp-content/uploads/2025/04/strawbury_stays.png",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ViewTransitions>
      <html lang="en" className={`scroll-smooth ${inter.variable}`}>
        <head>
          <link rel="preconnect" href="https://bookings.strawburystays.com" />
          <link rel="preconnect" href="https://strawburystays.com" />
          <link rel="dns-prefetch" href="https://bookings.strawburystays.com" />
          <link rel="dns-prefetch" href="https://strawburystays.com" />
        </head>
        <body className="pb-20 font-sans antialiased sm:pb-14">
          <Navbar />
          {children}
          <Footer />
          <PersistentConversionLayer />
          <EmergencySupportBanner />
          <Toaster position="bottom-right" richColors />
        </body>
      </html>
    </ViewTransitions>
  );
}
