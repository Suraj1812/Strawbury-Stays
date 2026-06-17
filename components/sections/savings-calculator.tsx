"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Calculator, PoundSterling } from "lucide-react";
import { Button } from "@/components/ui/button";

const strawburyAverage = 111;

export default function SavingsCalculator() {
  const [teamMembers, setTeamMembers] = useState(8);
  const [lengthOfStay, setLengthOfStay] = useState(21);
  const [hotelSpend, setHotelSpend] = useState(185);

  const values = useMemo(() => {
    const hotelTotal = teamMembers * lengthOfStay * hotelSpend;
    const strawburyTotal = teamMembers * lengthOfStay * strawburyAverage;
    const savings = Math.max(hotelTotal - strawburyTotal, 0);
    const percent = hotelTotal > 0 ? Math.round((savings / hotelTotal) * 100) : 0;

    return { hotelTotal, strawburyTotal, savings, percent };
  }, [hotelSpend, lengthOfStay, teamMembers]);

  return (
    <section id="savings" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <span className="text-sm font-bold uppercase text-rose-600">
              Savings calculator
            </span>
            <h2 className="mt-3 text-3xl font-black text-gray-950 sm:text-5xl">
              How much can your company save?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Move recurring team stays out of hotel inventory and into serviced homes
              with kitchens, laundry, parking options, and one human support team.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="rounded-lg border border-gray-100 bg-gray-50 p-5 shadow-xl sm:p-8"
          >
            <div className="grid gap-6">
              <SliderRow
                label="Team members"
                value={teamMembers}
                min={1}
                max={40}
                suffix="people"
                onChange={setTeamMembers}
              />
              <SliderRow
                label="Length of stay"
                value={lengthOfStay}
                min={3}
                max={120}
                suffix="nights"
                onChange={setLengthOfStay}
              />
              <SliderRow
                label="Current hotel spend"
                value={hotelSpend}
                min={90}
                max={320}
                prefix="£"
                suffix="/night"
                onChange={setHotelSpend}
              />
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <Metric label="Hotels" value={`£${values.hotelTotal.toLocaleString("en-GB")}`} />
              <Metric
                label="Strawbury"
                value={`£${values.strawburyTotal.toLocaleString("en-GB")}`}
              />
              <Metric
                label="Savings"
                value={`£${values.savings.toLocaleString("en-GB")}`}
                accent
              />
            </div>

            <div className="mt-6 rounded-lg bg-gray-950 p-5 text-white">
              <div className="flex items-center gap-2 text-sm font-bold text-green-300">
                <PoundSterling className="h-4 w-4" />
                Live saving: {values.percent}% against hotels
              </div>
              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-white/65">
                  Pricing based on the live Strawbury average from the comparison widget.
                </p>
                <a href="#contact">
                  <Button className="ripple h-12 rounded-lg bg-rose-600 px-6 text-white hover:bg-rose-700">
                    Switch to Strawbury
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  prefix = "",
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  prefix?: string;
  suffix: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="flex items-center gap-2 font-bold text-gray-900">
          <Calculator className="h-4 w-4 text-rose-600" />
          {label}
        </span>
        <span className="rounded-lg bg-white px-3 py-1 text-sm font-black text-gray-950 shadow-sm">
          {prefix}
          {value}
          {suffix.startsWith("/") ? suffix : ` ${suffix}`}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="accent-rose-600 h-2 w-full cursor-pointer"
      />
    </label>
  );
}

function Metric({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <div className="text-xs font-bold uppercase text-gray-500">{label}</div>
      <div className={accent ? "mt-2 text-2xl font-black text-green-600" : "mt-2 text-2xl font-black text-gray-950"}>
        {value}
      </div>
    </div>
  );
}
