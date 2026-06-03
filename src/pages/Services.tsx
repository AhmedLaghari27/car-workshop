import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServicesHero from "../components/Serviceshero";
import ServicesGrid from "../components/Servicesgrid";
import ServiceProcess from "../components/Serviceprocess";
import WorkshopShowcase from "../components/Workshopshowcase";
import PricingOverview from "../components/Pricingoverview";
import ServicesCTA from "../components/Servicescta";

const Services = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <main className="bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar />
      <ServicesHero />
      <ServicesGrid />
      <ServiceProcess />
      <WorkshopShowcase />
      <PricingOverview />
      <ServicesCTA />
      <Footer />
    </main>
  );
};

export default Services;