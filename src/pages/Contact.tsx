import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactHero from "../components/Contacthero";
import ContactFormSection from "../components/Contactformsection";
import ContactInfo from "../components/Contactinfo";
import WorkingHours from "../components/Workinghour";
import FAQSection from "../components/Faqsectiom";
import ContactMap from "../components/Contactmap";

const Contact = () => {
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
      <ContactHero />
      <ContactFormSection />
      <ContactInfo />
      <WorkingHours />
      <ContactMap />
      <FAQSection />
      <Footer />
    </main>
  );
};

export default Contact;