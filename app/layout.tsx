import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Strawbury Stays | Serviced Homes for Teams on the Move",
  description:
    "Fully serviced, ready‑to‑live‑in homes for corporate guests and long‑stay professionals across Greater Manchester.",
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
    title: "Strawbury Stays | Serviced Homes for Teams on the Move",
    description:
      "Fully serviced homes for corporate guests and long‑stay professionals across Greater Manchester.",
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
    title: "Strawbury Stays | Serviced Homes for Teams on the Move",
    description:
      "Fully serviced homes for corporate guests and long‑stay professionals across Greater Manchester.",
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
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
        <Footer />
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}