"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { recentlyViewedKey, type Property } from "@/lib/properties";

type RecentProperty = Pick<
  Property,
  "id" | "name" | "location" | "images" | "link" | "nightlyRate"
>;

function readRecentlyViewed() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    return JSON.parse(window.localStorage.getItem(recentlyViewedKey) ?? "[]") as RecentProperty[];
  } catch {
    window.localStorage.removeItem(recentlyViewedKey);
    return [];
  }
}

export default function RecentlyViewed() {
  const [items, setItems] = useState<RecentProperty[]>([]);

  useEffect(() => {
    const sync = () => setItems(readRecentlyViewed());

    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("strawbury-recently-viewed", sync);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("strawbury-recently-viewed", sync);
    };
  }, []);

  if (!items.length) {
    return null;
  }

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="flex items-center gap-2 text-sm font-bold uppercase text-rose-600">
              <History className="h-4 w-4" />
              Recently viewed
            </span>
            <h2 className="mt-2 text-3xl font-black text-gray-950">
              Pick up where you left off
            </h2>
          </div>
          <a href="#properties" className="text-sm font-bold text-rose-600 hover:text-rose-700">
            Browse all available homes
          </a>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {items.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="group overflow-hidden rounded-lg border border-gray-100 bg-gray-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-40 overflow-hidden bg-gray-200">
                <Image
                  src={property.images[0]}
                  alt={property.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-4">
                <div className="text-xs font-bold uppercase text-gray-500">
                  From £{property.nightlyRate}/night
                </div>
                <h3 className="mt-2 font-black text-gray-950">{property.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{property.location}</p>
                <a href={property.link} target="_blank" rel="noopener noreferrer">
                  <Button className="ripple mt-4 h-11 w-full rounded-lg bg-rose-600 text-white hover:bg-rose-700">
                    Book Now - No Hotel Markups
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
