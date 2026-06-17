"use client";

import { motion } from "motion/react";

const partners = [
  "Auto Trader",
  "AJ Bell",
  "NHS Greater Manchester",
  "The University of Manchester",
  "Siemens",
  "Mace",
  "BAM Construction",
  "TalkTalk",
  "Manchester Airports Group",
  "Bupa",
];

export default function CorporatePartners() {
  return (
    <section className="overflow-hidden bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-8 text-center"
        >
          <span className="text-sm font-bold uppercase text-rose-600">
            Corporate partners
          </span>
          <h2 className="mt-3 text-3xl font-black text-gray-950">
            Built for Manchester teams in motion
          </h2>
        </motion.div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-gray-50 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-gray-50 to-transparent" />
        <div className="flex animate-logo-scroll gap-4">
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={`${partner}-${index}`}
              className="flex h-20 min-w-[240px] items-center justify-center rounded-lg border border-gray-100 bg-white px-6 text-center text-lg font-black text-gray-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose-100 hover:text-rose-600 hover:shadow-xl"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
