"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { BedDouble, CalendarCheck, PoundSterling, Users } from "lucide-react";
import BookingFlow from "@/components/conversion/booking-flow";

const metrics = [
  {
    label: "Active bookings",
    value: 18,
    suffix: "",
    icon: CalendarCheck,
  },
  {
    label: "Team members housed",
    value: 126,
    suffix: "",
    icon: Users,
  },
  {
    label: "Money saved vs hotels",
    value: 84200,
    prefix: "£",
    suffix: "",
    icon: PoundSterling,
  },
  {
    label: "Upcoming check-ins",
    value: 9,
    suffix: "",
    icon: BedDouble,
  },
];

const checkIns = [
  { team: "Site engineering", place: "Etihad Campus", date: "Tomorrow" },
  { team: "Healthcare install", place: "Stockport", date: "Fri 19 Jun" },
  { team: "Build crew", place: "Bury Town", date: "Mon 22 Jun" },
];

export default function CorporateDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <span className="text-sm font-bold uppercase text-rose-600">
              Corporate command centre
            </span>
            <h2 className="mt-3 text-3xl font-black text-gray-950 sm:text-5xl">
              See every stay, every saving, every check-in.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              The corporate dashboard gives your team a clean operating view across
              Manchester stays, housed staff, upcoming arrivals, and savings against
              hotels.
            </p>
            <div className="mt-8">
              <BookingFlow
                triggerLabel="House Your Team in 24 Hours"
                triggerClassName="rounded-lg bg-rose-600 text-white hover:bg-rose-700"
              />
            </div>
          </motion.div>

          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 28, rotateX: 4 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="rounded-lg border border-gray-200 bg-gray-950 p-3 shadow-2xl shadow-gray-300"
          >
            <div className="rounded-lg bg-white p-5">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-gray-100 pb-4">
                <div>
                  <div className="text-xs font-bold uppercase text-gray-500">
                    Strawbury HQ
                  </div>
                  <div className="text-xl font-black text-gray-950">
                    Manchester Team Housing
                  </div>
                </div>
                <div className="rounded-lg bg-green-50 px-3 py-2 text-sm font-bold text-green-700">
                  Live
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {metrics.map((metric, index) => {
                  const Icon = metric.icon;

                  return (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.08 }}
                      className="rounded-lg border border-gray-100 bg-gray-50 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CountUp
                        active={inView}
                        value={metric.value}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                      />
                      <div className="mt-1 text-sm font-semibold text-gray-500">
                        {metric.label}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-lg border border-gray-100">
                {checkIns.map((item) => (
                  <div
                    key={`${item.team}-${item.place}`}
                    className="grid grid-cols-[1fr_auto] gap-4 border-b border-gray-100 p-4 last:border-b-0"
                  >
                    <div>
                      <div className="font-bold text-gray-950">{item.team}</div>
                      <div className="text-sm text-gray-500">{item.place}</div>
                    </div>
                    <div className="text-right text-sm font-bold text-rose-600">
                      {item.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CountUp({
  active,
  value,
  prefix = "",
  suffix = "",
}: {
  active: boolean;
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <div className="text-3xl font-black text-gray-950">
      {prefix}
      {display.toLocaleString("en-GB")}
      {suffix}
    </div>
  );
}
