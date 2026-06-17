import { PhoneCall } from "lucide-react";

export default function EmergencySupportBanner() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-green-400/20 bg-gray-950 px-4 py-3 text-white shadow-2xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 text-center text-sm font-bold sm:flex-row sm:gap-4">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" />
          24/7 Human Support - Average Response: 4 Minutes. No bots. No queues.
        </span>
        <a
          href="tel:+441611234567"
          className="inline-flex items-center gap-2 text-green-300 hover:text-green-200"
        >
          <PhoneCall className="h-4 w-4" />
          Call now
        </a>
      </div>
    </div>
  );
}
