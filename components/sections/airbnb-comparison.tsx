"use client";

import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import BookingFlow from "@/components/conversion/booking-flow";

const rows = [
  "No hidden fees",
  "Professional cleaning",
  "Dedicated support team",
  "Flexible corporate invoicing",
  "Consistent quality standards",
  "No host cancellations",
];

export default function AirbnbComparison() {
  return (
    <section id="airbnb-comparison" className="bg-gray-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="text-sm font-bold uppercase text-rose-300">
            Why us vs Airbnb
          </span>
          <h2 className="mt-3 text-3xl font-black sm:text-5xl">
            Built for companies. Not host roulette.
          </h2>
          <p className="mt-5 text-lg text-white/65">
            Your team needs reliability, invoicing, and someone who answers the phone.
            Strawbury Stays is corporate housing without consumer-platform chaos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="overflow-hidden rounded-lg border border-white/10 bg-white shadow-2xl shadow-black/30"
        >
          <div className="grid grid-cols-[1.2fr_0.9fr_0.9fr] bg-gray-100 text-sm font-black uppercase text-gray-500">
            <div className="p-4 sm:p-6">Corporate requirement</div>
            <div className="bg-green-50 p-4 text-center text-green-700 sm:p-6">
              Strawbury Stays
            </div>
            <div className="bg-red-50 p-4 text-center text-red-700 sm:p-6">
              Airbnb
            </div>
          </div>
          {rows.map((row, index) => (
            <motion.div
              key={row}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="grid grid-cols-[1.2fr_0.9fr_0.9fr] border-t border-gray-100 text-gray-950"
            >
              <div className="flex items-center p-4 text-sm font-bold sm:p-6 sm:text-base">
                {row}
              </div>
              <div className="flex items-center justify-center bg-green-50 p-4 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-200">
                  <Check className="h-6 w-6" />
                </span>
              </div>
              <div className="flex items-center justify-center bg-red-50 p-4 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white shadow-lg shadow-red-200">
                  <X className="h-6 w-6" />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <BookingFlow
            triggerLabel="Switch from Airbnb - Save 30%"
            triggerClassName="rounded-lg bg-rose-600 text-white hover:bg-rose-700"
          />
        </div>
      </div>
    </section>
  );
}
