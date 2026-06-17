"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Star } from "lucide-react";

const googleReviews = [
  {
    quote: "Fast response, spotless apartment, and easy arrival for our team.",
    name: "Operations lead",
  },
  {
    quote: "Much easier than coordinating hotels across Manchester.",
    name: "Project manager",
  },
  {
    quote: "Professional support and simple invoicing from day one.",
    name: "HR coordinator",
  },
];

export default function TrustBar() {
  return (
    <section className="border-y border-gray-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <a
              href="https://uk.trustpilot.com/review/strawburystays.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-100 bg-gray-50 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="text-xs font-bold uppercase text-gray-500">
                Trustpilot rating widget
              </div>
              <div className="mt-3 flex items-center gap-2">
                {[...Array(5)].map((_, index) => (
                  <span
                    key={index}
                    className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#00b67a] text-white"
                  >
                    <Star className="h-4 w-4 fill-white" />
                  </span>
                ))}
              </div>
              <div className="mt-3 text-lg font-black text-gray-950">
                Rated Excellent
              </div>
              <div className="text-sm text-gray-500">Verified platform link</div>
            </a>

            <div className="rounded-lg border border-gray-100 bg-gray-50 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="text-xs font-bold uppercase text-gray-500">
                Existing Trustpilot badge
              </div>
              <Image
                src="https://strawburystays.com/wp-content/uploads/2025/04/rated-excellent-1.png"
                alt="Rated Excellent"
                width={260}
                height={90}
                className="mt-3 h-auto w-full max-w-[260px]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-lg border border-gray-100 bg-gray-950 p-5 text-white shadow-xl"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase text-rose-300">
                  Google Reviews carousel
                </div>
                <div className="mt-1 text-xl font-black">Real people. Real stays.</div>
              </div>
              <div className="flex items-center gap-1 text-yellow-300">
                {[...Array(5)].map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-yellow-300" />
                ))}
              </div>
            </div>
            <div className="flex animate-logo-scroll gap-4">
              {[...googleReviews, ...googleReviews].map((review, index) => (
                <div
                  key={`${review.name}-${index}`}
                  className="min-w-[260px] rounded-lg bg-white/10 p-4"
                >
                  <p className="text-sm leading-relaxed text-white/80">{review.quote}</p>
                  <div className="mt-4 text-sm font-bold text-white">{review.name}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
