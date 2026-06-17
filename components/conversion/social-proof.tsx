"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { Building2 } from "lucide-react";

const notifications = [
  "TechCorp just booked 3 apartments in Deansgate",
  "MedEquip reserved 8 weeks near Stockport",
  "BuildRight housed 12 contractors in Bury Town",
  "Northline Digital requested a same-day team quote",
  "CivicWorks moved a project team from hotels to Strawbury",
];

export default function SocialProof() {
  useEffect(() => {
    let index = 0;
    const show = () => {
      toast.custom(
        () => (
          <div className="flex max-w-sm items-center gap-3 rounded-lg border border-gray-100 bg-white p-4 text-gray-950 shadow-2xl">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-black">Live booking signal</div>
              <div className="text-sm text-gray-600">{notifications[index]}</div>
            </div>
          </div>
        ),
        { duration: 4500 }
      );
      index = (index + 1) % notifications.length;
    };

    const first = window.setTimeout(show, 5500);
    const interval = window.setInterval(show, 19000);

    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
    };
  }, []);

  return null;
}
