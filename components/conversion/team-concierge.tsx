"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { ArrowRight, MessageCircle, Phone, UserRoundCheck } from "lucide-react";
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

const phone = "+441611234567";
const whatsappUrl =
  "https://wa.me/441611234567?text=Hi%20Strawbury%20Stays%2C%20I%20need%20corporate%20housing%20in%20Greater%20Manchester.";

export default function TeamConcierge() {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submitCallback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email: "callback@strawburystays.com",
        phone: phoneNumber,
        company: "Concierge callback",
        message: `Team concierge callback requested. Team size: ${teamSize || "Not provided"}.`,
      }),
    });

    setSubmitting(false);

    if (res.ok) {
      toast.success("Callback requested. A human is on it.");
      setName("");
      setPhoneNumber("");
      setTeamSize("");
    } else {
      toast.error("Please call or WhatsApp us directly.");
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="fixed bottom-20 left-4 z-40 flex max-w-[250px] items-center gap-3 rounded-lg bg-gray-950 px-4 py-3 text-left text-white shadow-2xl shadow-black/25 transition-all duration-300 hover:-translate-y-1 hover:bg-rose-600 sm:bottom-24">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white">
            <UserRoundCheck className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-black">Talk to a human in 90 seconds</span>
            <span className="text-xs text-white/65">WhatsApp or callback</span>
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md rounded-lg border-0 bg-white p-0 text-gray-950">
        <div className="rounded-t-lg bg-gray-950 p-6 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-white">
              Team Concierge
            </DialogTitle>
            <DialogDescription className="text-white/70">
              No bots. No queues. Get a human for Manchester corporate housing.
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="space-y-4 p-6">
          <div className="grid grid-cols-2 gap-3">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button className="ripple h-12 w-full rounded-lg bg-green-500 text-white hover:bg-green-600">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </Button>
            </a>
            <a href={`tel:${phone}`}>
              <Button variant="outline" className="h-12 w-full rounded-lg">
                <Phone className="mr-2 h-4 w-4" />
                Call now
              </Button>
            </a>
          </div>

          <form onSubmit={submitCallback} className="space-y-3">
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Name"
              required
              className="h-12 rounded-lg"
            />
            <Input
              value={phoneNumber}
              onChange={(event) => setPhoneNumber(event.target.value)}
              placeholder="Phone number"
              type="tel"
              required
              className="h-12 rounded-lg"
            />
            <Input
              value={teamSize}
              onChange={(event) => setTeamSize(event.target.value)}
              placeholder="Team size"
              className="h-12 rounded-lg"
            />
            <Button
              type="submit"
              disabled={submitting}
              className="ripple h-12 w-full rounded-lg bg-rose-600 text-white hover:bg-rose-700"
            >
              {submitting ? "Requesting..." : "Request 90-Second Callback"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
