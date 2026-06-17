import Hero from "@/components/sections/hero";
import TrustBar from "@/components/sections/trust-bar";
import Services from "@/components/sections/services";
import Properties from "@/components/sections/properties";
import CorporateSolutions from "@/components/sections/corporate-solutions";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";
import MapWrapper from "@/components/sections/map-wrapper";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <Services />
      <Properties />
      <CorporateSolutions />
      <Testimonials />
      <MapWrapper />
      <Contact />
    </main>
  );
}