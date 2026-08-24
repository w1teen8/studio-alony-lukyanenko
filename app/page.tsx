import { Hero } from "@/components/sections/Hero";
import { Benefits } from "@/components/sections/Benefits";
import { WhyUs } from "@/components/sections/WhyUs";
import { Services } from "@/components/sections/Services";
import { FeaturedService } from "@/components/sections/FeaturedService";
import { Portfolio } from "@/components/sections/Portfolio";
import { Philosophy } from "@/components/sections/Philosophy";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Testimonials } from "@/components/sections/Reviews";
import { Booking } from "@/components/sections/Booking";

export default function Home() {
  return (
    <>
      <Hero />
      <Benefits />
      <WhyUs />
      <Services />
      <FeaturedService />
      <Portfolio />
      <Philosophy />
      <BeforeAfter />
      <Testimonials />
      <Booking />
    </>
  );
}
