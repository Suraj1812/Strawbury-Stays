"use client";

import { FormEvent, useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const key = "strawbury-exit-offer-seen";

export default function ExitIntentOffer() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (window.localStorage.getItem(key)) {
      return;
    }

    const onMouseOut = (event: MouseEvent) => {
      if (event.clientY <= 0) {
        setOpen(true);
        window.localStorage.setItem(key, "true");
      }
    };

    const timeout = window.setTimeout(() => {
      if (!window.localStorage.getItem(key) && window.innerWidth < 768) {
        setOpen(true);
        window.localStorage.setItem(key, "true");
      }
    }, 18000);

    window.addEventListener("mouseout", onMouseOut);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  async function submitOffer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        source: "Exit Intent 10% Offer",
      }),
    });

    setSubmitting(false);

    if (res.ok) {
      toast.success("10% offer captured. We'll email the next step.");
      setOpen(false);
      setEmail("");
    } else {
      toast.error("Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md rounded-lg border-0 bg-white p-0 text-gray-950">
        <div className="bg-gray-950 p-6 text-white">
          <DialogHeader>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-rose-600">
              <Percent className="h-6 w-6" />
            </div>
            <DialogTitle className="text-3xl font-black text-white">
              Wait! Get 10% off your first team booking
            </DialogTitle>
            <DialogDescription className="text-white/70">
              Corporate stay, no hotel markup, direct human support.
            </DialogDescription>
          </DialogHeader>
        </div>
        <form onSubmit={submitOffer} className="space-y-4 p-6">
          <Input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Work email"
            type="email"
            required
            className="h-12 rounded-lg"
          />
          <Button
            type="submit"
            disabled={submitting}
            className="ripple h-12 w-full rounded-lg bg-rose-600 text-white hover:bg-rose-700"
          >
            {submitting ? "Capturing..." : "Claim 10% Team Booking Offer"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
