"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { allPropertiesLink, properties } from "@/lib/properties";

export default function AggressivePrefetch() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/");

    const links = [
      "https://bookings.strawburystays.com",
      allPropertiesLink,
      ...properties.map((property) => property.link),
    ].map((href) => {
      const link = document.createElement("link");
      link.rel = href === "https://bookings.strawburystays.com" ? "preconnect" : "prefetch";
      link.href = href;
      document.head.appendChild(link);
      return link;
    });

    return () => {
      links.forEach((link) => link.remove());
    };
  }, [router]);

  return null;
}
