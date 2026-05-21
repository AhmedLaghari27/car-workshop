import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Home from "./pages/Home";

// Placeholder pages — replace with your actual page components when ready
const About = () => (
  <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
    <p className="text-white font-['Bebas_Neue'] text-5xl">About Us — Coming Soon</p>
  </div>
);
const Services = () => (
  <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
    <p className="text-white font-['Bebas_Neue'] text-5xl">Services — Coming Soon</p>
  </div>
);
const Contact = () => (
  <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
    <p className="text-white font-['Bebas_Neue'] text-5xl">Contact Us — Coming Soon</p>
  </div>
);

// Page transition wrapper
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3, ease: "easeIn" } },
};

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
  >
    {children}
  </motion.div>
);

// Inner component so we can use useLocation inside Router
const AppRoutes = () => {
  const location = useLocation();

  // Kill all ScrollTriggers on route change so they don't bleed between pages
  useEffect(() => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    ScrollTrigger.refresh();
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />
        <Route
          path="/about"
          element={
            <PageWrapper>
              <About />
            </PageWrapper>
          }
        />
        <Route
          path="/services"
          element={
            <PageWrapper>
              <Services />
            </PageWrapper>
          }
        />
        <Route
          path="/contact"
          element={
            <PageWrapper>
              <Contact />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  // Register GSAP plugins once at the app level
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Match media for reduced motion accessibility
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.globalTimeline.timeScale(0);
    });

    return () => mm.revert();
  }, []);

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;