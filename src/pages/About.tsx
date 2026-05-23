import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AboutHero from "../components/Abouthero";
import CompanyIntro from "../components/Companyintro";
import WorkshopStory from "../components/WorkShopStory";
import MissionVision from "../components/MIssionVision";
import TeamSection from "../components/TeamSection";
import ExperienceStats from "../components/ExperienceStats";
import WhyChooseUsAbout from "../components/WhyChooseAbout";

const About = () => {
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
      <AboutHero />
      <CompanyIntro />
      <WorkshopStory />
      <MissionVision />
      <ExperienceStats />
      <TeamSection />
      <WhyChooseUsAbout />
      <Footer />
    </main>
  );
};

export default About;