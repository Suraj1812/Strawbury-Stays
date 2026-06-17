import AggressivePrefetch from "@/components/conversion/aggressive-prefetch";
import ExitIntentOffer from "@/components/conversion/exit-intent-offer";
import QuickQuotePanel from "@/components/conversion/quick-quote-panel";
import SocialProof from "@/components/conversion/social-proof";
import TeamConcierge from "@/components/conversion/team-concierge";

export default function PersistentConversionLayer() {
  return (
    <>
      <AggressivePrefetch />
      <SocialProof />
      <ExitIntentOffer />
      <QuickQuotePanel />
      <TeamConcierge />
    </>
  );
}
