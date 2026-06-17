"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, Hotel, Home } from "lucide-react";

type PriceConfig = {
  market: string;
  currency: string;
  hotelAverageNightly: number;
  strawburyAverageNightly: number;
  corporateTeamSize: number;
  defaultStayNights: number;
  lastUpdated: string;
};

const fallbackConfig: PriceConfig = {
  market: "Greater Manchester",
  currency: "GBP",
  hotelAverageNightly: 185,
  strawburyAverageNightly: 111,
  corporateTeamSize: 6,
  defaultStayNights: 14,
  lastUpdated: "2026-06-17",
};

export default function PriceComparisonWidget() {
  const [config, setConfig] = useState<PriceConfig>(fallbackConfig);
  const [hotelRate, setHotelRate] = useState(0);
  const [strawburyRate, setStrawburyRate] = useState(0);

  useEffect(() => {
    let active = true;

    fetch("/data/price-comparison.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : fallbackConfig))
      .then((data: PriceConfig) => {
        if (active) {
          setConfig(data);
        }
      })
      .catch(() => {
        if (active) {
          setConfig(fallbackConfig);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const duration = 900;
    const started = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setHotelRate(Math.round(config.hotelAverageNightly * eased));
      setStrawburyRate(Math.round(config.strawburyAverageNightly * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [config]);

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: config.currency,
        maximumFractionDigits: 0,
      }),
    [config.currency]
  );

  const savingPercent = Math.round(
    ((config.hotelAverageNightly - config.strawburyAverageNightly) /
      config.hotelAverageNightly) *
      100
  );
  const totalSaving =
    (config.hotelAverageNightly - config.strawburyAverageNightly) *
    config.corporateTeamSize *
    config.defaultStayNights;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1 }}
      className="mx-auto mt-10 w-full max-w-3xl rounded-lg border border-white/15 bg-white/12 p-3 text-left text-white shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-4"
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="rounded-lg bg-white/10 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-rose-100">
            <Hotel className="h-4 w-4" />
            Manchester hotel average
          </div>
          <div className="text-3xl font-black">
            {formatter.format(hotelRate)}
            <span className="text-sm font-semibold text-white/60"> / night</span>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="rounded-lg bg-green-500 px-5 py-4 text-center text-white shadow-lg shadow-green-900/30">
            <div className="flex items-center justify-center gap-1 text-xs font-bold uppercase">
              <ArrowDownRight className="h-4 w-4" />
              vs Hotels
            </div>
            <div className="text-3xl font-black">Save {savingPercent}%</div>
          </div>
        </div>

        <div className="rounded-lg bg-white p-4 text-gray-950">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-rose-600">
            <Home className="h-4 w-4" />
            Strawbury Stays average
          </div>
          <div className="text-3xl font-black">
            {formatter.format(strawburyRate)}
            <span className="text-sm font-semibold text-gray-500"> / night</span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex flex-col gap-2 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between">
        <span>
          {config.corporateTeamSize} people for {config.defaultStayNights} nights:
          {" "}
          <strong className="text-green-300">
            {formatter.format(totalSaving)} saved
          </strong>
        </span>
        <span className="text-white/55">Rates update from JSON config</span>
      </div>
    </motion.div>
  );
}
