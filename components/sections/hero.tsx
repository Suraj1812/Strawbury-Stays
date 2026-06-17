"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { BadgeCheck, Building2, ShieldCheck, Star } from "lucide-react";
import BookingFlow from "@/components/conversion/booking-flow";
import PriceComparisonWidget from "@/components/conversion/price-comparison-widget";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden pt-28 pb-16"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-rose-900/80 to-gray-900 z-10" />
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://strawburystays.com/wp-content/uploads/2025/04/shutterstock_2041568867-scaled.jpg')] bg-cover bg-center" />
      </motion.div>

      <div className="relative z-20 mx-auto max-w-6xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-400/20 bg-rose-600/30 px-4 py-2 text-sm font-medium text-rose-100 backdrop-blur-md">
            <Star className="h-4 w-4 fill-rose-300 text-rose-300" />
            Greater Manchester corporate housing for teams that move fast
          </span>
          <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-lg border border-green-300/25 bg-green-500/15 px-4 py-2 text-sm font-bold text-green-200 shadow-lg shadow-green-950/20 backdrop-blur-md">
            <ShieldCheck className="h-4 w-4" />
            Not happy in 24 hours? We will move your team for free. No questions asked.
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mb-8 text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl md:text-7xl"
        >
          Corporate housing that beats
          <br />
          <span className="gradient-text text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-white to-rose-300">
            hotels and Airbnb
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-gray-200 sm:text-xl"
        >
          Premium serviced homes for project teams, relocations, and long-stay
          professionals. Human support, direct invoicing, consistent standards,
          and no hotel markups.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col justify-center gap-4 sm:flex-row"
        >
          <BookingFlow triggerClassName="rounded-full" />
          <a href="#contact">
            <Button
              size="lg"
              variant="outline"
              className="ripple h-14 rounded-full border-rose-400/50 px-8 text-lg text-rose-100 backdrop-blur-sm hover:border-rose-300 hover:bg-rose-600/20"
            >
              <Building2 className="mr-2 h-5 w-5" /> Stop Overpaying Hotels
            </Button>
          </a>
          <a href="#airbnb-comparison">
            <Button
              size="lg"
              variant="outline"
              className="ripple h-14 rounded-full border-white/20 bg-white/10 px-8 text-lg text-white backdrop-blur-sm hover:bg-white/20"
            >
              <BadgeCheck className="mr-2 h-5 w-5" /> Switch from Airbnb - Save 30%
            </Button>
          </a>
        </motion.div>

        <PriceComparisonWidget />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-5"
        >
          {[
            { number: "60s", label: "Booking flow" },
            { number: "4 min", label: "Avg response" },
            { number: "24/7", label: "Human support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-white">{stat.number}</div>
              <div className="text-sm text-rose-200/70 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
        </div>
      </motion.div>
    </section>
  );
}
