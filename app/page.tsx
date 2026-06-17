export const unstable_instant = { prefetch: "static" };

import Hero from "@/components/sections/hero";
import TrustBar from "@/components/sections/trust-bar";
import Services from "@/components/sections/services";
import Properties from "@/components/sections/properties";
import CorporateSolutions from "@/components/sections/corporate-solutions";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";
import MapWrapper from "@/components/sections/map-wrapper";
import AirbnbComparison from "@/components/sections/airbnb-comparison";
import SavingsCalculator from "@/components/sections/savings-calculator";
import CorporateDashboard from "@/components/sections/corporate-dashboard";
import CorporatePartners from "@/components/sections/corporate-partners";
import RecentlyViewed from "@/components/sections/recently-viewed";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <CorporatePartners />
      <Services />
      <Properties />
      <RecentlyViewed />
      <AirbnbComparison />
      <SavingsCalculator />
      <CorporateDashboard />
      <CorporateSolutions />
      <Testimonials />
      <MapWrapper />
      <Contact />
    </main>
  );
}
