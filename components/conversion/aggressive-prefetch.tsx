"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AggressivePrefetch() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/");
    fetch("/data/price-comparison.json", { cache: "force-cache" }).catch(() => undefined);

    const links = [
      "https://bookings.strawburystays.com",
      "https://strawburystays.com",
    ].map((href) => {
      const link = document.createElement("link");
      link.rel = "preconnect";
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
