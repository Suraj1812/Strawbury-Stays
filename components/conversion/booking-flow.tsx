"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, CalendarDays, Check, Clock, Home, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { properties } from "@/lib/properties";
import { cn } from "@/lib/utils";

type BookingFlowProps = {
  triggerLabel?: string;
  triggerClassName?: string;
};

const steps = ["Select Dates", "Choose Property", "Confirm"];

function dateValue(offsetDays: number) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

function nightsBetween(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) {
    return 1;
  }

  const start = new Date(checkIn).getTime();
  const end = new Date(checkOut).getTime();
  return Math.max(Math.round((end - start) / 86400000), 1);
}

function bookingUrl(propertyLink: string, checkIn: string, checkOut: string, guests: number) {
  const url = new URL(propertyLink);
  url.searchParams.set("checkin", checkIn);
  url.searchParams.set("checkout", checkOut);
  url.searchParams.set("guests", String(guests));
  return url.toString();
}

export default function BookingFlow({
  triggerLabel = "Book Now - No Hotel Markups",
  triggerClassName,
}: BookingFlowProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(4);
  const [selectedPropertyId, setSelectedPropertyId] = useState(properties[0].id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [seconds, setSeconds] = useState(60);

  const selectedProperty =
    properties.find((property) => property.id === selectedPropertyId) ?? properties[0];
  const stayNights = nightsBetween(checkIn, checkOut);
  const progress = ((step + 1) / steps.length) * 100;
  const canContinue = step === 0 ? checkIn < checkOut && guests > 0 : true;

  const total = useMemo(
    () => selectedProperty.nightlyRate * stayNights,
    [selectedProperty.nightlyRate, stayNights]
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    const interval = window.setInterval(() => {
      setSeconds((value) => (value > 0 ? value - 1 : 0));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [open]);

  function handleOpenChange(value: boolean) {
    setOpen(value);

    if (value) {
      setToday(dateValue(0));
      setCheckIn(dateValue(1));
      setCheckOut(dateValue(8));
      setSeconds(60);
    }
  }

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name || !email) {
      return;
    }

    setSubmitting(true);

    const redirectUrl = bookingUrl(selectedProperty.link, checkIn, checkOut, guests);

    try {
      await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          checkIn,
          checkOut,
          guests,
          propertyId: selectedProperty.id,
          propertyName: selectedProperty.name,
          propertyLink: redirectUrl,
          estimatedTotal: total,
        }),
      });
    } finally {
      window.location.href = redirectUrl;
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className={cn(
            "ripple h-14 bg-white px-8 text-lg text-gray-950 shadow-xl shadow-white/10 hover:bg-gray-100",
            triggerClassName
          )}
        >
          <Home className="mr-2 h-5 w-5" />
          {triggerLabel}
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/button:translate-x-1" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto rounded-lg border-0 bg-white p-0 text-gray-950 shadow-2xl">
        <div className="bg-gray-950 p-6 text-white">
          <DialogHeader>
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-lg bg-green-500/15 px-3 py-2 text-sm font-bold text-green-300">
                <Clock className="h-4 w-4" />
                {seconds}s priority hold
              </div>
              <div className="text-sm text-white/65">No account needed</div>
            </div>
            <DialogTitle className="text-2xl font-black text-white">
              Book in 60 Seconds
            </DialogTitle>
            <DialogDescription className="text-white/70">
              Select dates, pick a Manchester home, and jump straight to secure booking.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 h-2 rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-rose-600"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-xs font-bold uppercase text-white/55">
            {steps.map((label, index) => (
              <div
                key={label}
                className={cn(
                  "rounded-lg border border-white/10 px-3 py-2 text-center",
                  index <= step && "border-rose-400/50 bg-rose-600/25 text-white"
                )}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={submitBooking} className="p-6">
          {step === 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid gap-4 sm:grid-cols-3"
            >
              <label className="space-y-2">
                <span className="text-sm font-semibold text-gray-700">Check-in</span>
                <Input
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(event) => setCheckIn(event.target.value)}
                  className="h-12 rounded-lg"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold text-gray-700">Check-out</span>
                <Input
                  type="date"
                  value={checkOut}
                  min={checkIn || today}
                  onChange={(event) => setCheckOut(event.target.value)}
                  className="h-12 rounded-lg"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold text-gray-700">Team size</span>
                <Input
                  type="number"
                  min={1}
                  max={24}
                  value={guests}
                  onChange={(event) => setGuests(Number(event.target.value))}
                  className="h-12 rounded-lg"
                />
              </label>
              <div className="sm:col-span-3 rounded-lg bg-rose-50 p-4 text-sm font-semibold text-rose-700">
                <CalendarDays className="mr-2 inline h-4 w-4" />
                {stayNights} nights held for your team. Flexible corporate invoicing available.
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid gap-4 md:grid-cols-3"
            >
              {properties.map((property) => (
                <button
                  type="button"
                  key={property.id}
                  onClick={() => setSelectedPropertyId(property.id)}
                  className={cn(
                    "group rounded-lg border p-3 text-left transition-all hover:-translate-y-1 hover:border-rose-200 hover:shadow-xl",
                    selectedPropertyId === property.id
                      ? "border-rose-600 ring-2 ring-rose-600/15"
                      : "border-gray-200"
                  )}
                >
                  <div className="relative mb-3 h-32 overflow-hidden rounded-lg bg-gray-100">
                    <Image
                      src={property.images[0]}
                      alt={property.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="font-bold text-gray-950">{property.shortName}</div>
                  <div className="mt-1 text-sm text-gray-500">{property.location}</div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span>{property.beds} beds</span>
                    <strong className="text-rose-600">£{property.nightlyRate}/night</strong>
                  </div>
                </button>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid gap-5 lg:grid-cols-[1fr_0.8fr]"
            >
              <div className="space-y-4">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">Name</span>
                  <Input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    required
                    className="h-12 rounded-lg"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">Email</span>
                  <Input
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@company.com"
                    type="email"
                    required
                    className="h-12 rounded-lg"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-gray-700">Phone</span>
                  <Input
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+44..."
                    type="tel"
                    className="h-12 rounded-lg"
                  />
                </label>
              </div>

              <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-green-700">
                  <ShieldCheck className="h-4 w-4" />
                  Service Guarantee
                </div>
                <div className="text-xl font-black text-gray-950">{selectedProperty.name}</div>
                <div className="mt-2 text-sm text-gray-500">{checkIn} to {checkOut}</div>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-white p-3">
                    <div className="text-gray-500">Team</div>
                    <strong>{guests} people</strong>
                  </div>
                  <div className="rounded-lg bg-white p-3">
                    <div className="text-gray-500">Estimate</div>
                    <strong>£{total.toLocaleString("en-GB")}</strong>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((value) => Math.max(value - 1, 0))}
              disabled={step === 0 || submitting}
              className="h-12 rounded-lg"
            >
              Back
            </Button>

            {step < 2 ? (
              <Button
                type="button"
                disabled={!canContinue}
                onClick={() => setStep((value) => Math.min(value + 1, 2))}
                className="ripple h-12 rounded-lg bg-rose-600 px-8 text-white hover:bg-rose-700"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={submitting}
                className="ripple h-12 rounded-lg bg-rose-600 px-8 text-white hover:bg-rose-700"
              >
                {submitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Check className="mr-2 h-4 w-4" />
                )}
                House Your Team in 24 Hours
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
