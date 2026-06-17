"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { ArrowRight, Calculator, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function QuickQuotePanel() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [duration, setDuration] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        teamSize,
        duration,
        source: "Quick Quote",
      }),
    });

    setSubmitting(false);

    if (res.ok) {
      toast.success("Quote request sent. We'll move quickly.");
      setOpen(false);
      setName("");
      setEmail("");
      setTeamSize("");
      setDuration("");
    } else {
      toast.error("Quote request failed. Please try again.");
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 rounded-l-lg bg-rose-600 px-3 py-5 text-sm font-black uppercase text-white shadow-2xl transition-all duration-300 hover:bg-rose-700 lg:block"
        style={{ writingMode: "vertical-rl" }}
      >
        Quick Quote
      </button>

      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: "110%" }}
            animate={{ x: 0 }}
            exit={{ x: "110%" }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="fixed bottom-16 right-0 top-0 z-50 w-full max-w-md border-l border-gray-100 bg-white p-6 shadow-2xl sm:bottom-12"
          >
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold uppercase text-rose-600">
                  <Calculator className="h-4 w-4" />
                  Quick quote
                </div>
                <h2 className="mt-2 text-3xl font-black text-gray-950">
                  Get team housing priced today
                </h2>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
                aria-label="Close quick quote"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={submitQuote} className="space-y-4">
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Name"
                required
                className="h-12 rounded-lg"
              />
              <Input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email"
                type="email"
                required
                className="h-12 rounded-lg"
              />
              <Input
                value={teamSize}
                onChange={(event) => setTeamSize(event.target.value)}
                placeholder="Team size"
                required
                className="h-12 rounded-lg"
              />
              <Input
                value={duration}
                onChange={(event) => setDuration(event.target.value)}
                placeholder="Duration"
                required
                className="h-12 rounded-lg"
              />
              <Button
                type="submit"
                disabled={submitting}
                className="ripple h-12 w-full rounded-lg bg-rose-600 text-white hover:bg-rose-700"
              >
                {submitting ? "Sending..." : "Get Quote"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
