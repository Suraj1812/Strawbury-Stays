import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Strawbury Stays | Serviced Homes for Teams on the Move",
  description:
    "Fully serviced, ready‑to‑live‑in homes for corporate guests and long‑stay professionals across Greater Manchester. No hotel hassle. Just real homes with real service.",
  keywords: [
    "serviced apartments Manchester",
    "corporate housing Manchester",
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
        url: "https://peachpuff-dunlin-460956.hostingersite.com/wp-content/uploads/2023/11/Copy-of-Untitled-600-x-270-px.png",
        width: 600,
        height: 270,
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
      "https://peachpuff-dunlin-460956.hostingersite.com/wp-content/uploads/2023/11/Copy-of-Untitled-600-x-270-px.png",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}