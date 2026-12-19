import HeroSection from "@/components/sections/hero-section";
import OfferBanner from "@/components/sections/OfferBanner";
import Subscribe from "@/components/sections/Subscribe";
import TestimonialsSection from "@/components/sections/testimonials-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TestimonialsSection />
      <OfferBanner/>
      {/* <Subscribe/> */}
    </>
  );
}
