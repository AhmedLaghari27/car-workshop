import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import heroBg from "../assets/images/hero-bg.jpg";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      if (headlineRef.current) {
        const chars = headlineRef.current.querySelectorAll(".char");
        tl.fromTo(
          chars,
          { y: 100, opacity: 0, rotateX: -90 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.0,
            stagger: 0.03,
            ease: "expo.out",
          }
        );
      }

      tl.fromTo(
        subRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      );

      tl.fromTo(
        ".hero-cta",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
        "-=0.4"
      );

      tl.fromTo(
        ".hero-badge",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" },
        "-=0.5"
      );

      // Parallax on scroll
      gsap.to(imageRef.current, {
        y: "20%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const words = ["PRECISION", "IN", "EVERY", "DRIVE"];

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div ref={imageRef} className="absolute inset-0 scale-110">
        <img
          src={heroBg}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/50 to-[#0a0a0a] z-10" />
      <div className="absolute inset-0 bg-[#0a0a0a]/30 z-10" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-2 mb-8 px-4 py-2 border border-[#e8471a]/40 bg-[#e8471a]/10 rounded-full backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#e8471a] animate-pulse" />
          <span className="text-[#e8471a] text-xs font-semibold tracking-[0.2em] uppercase">
            Karachi's Premium Auto Workshop
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-['Bebas_Neue'] text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-[0.05em] text-white mb-6"
          style={{ perspective: "800px" }}
        >
          {words.map((word, wi) => (
            <span key={wi} className="inline-block mr-[0.2em] last:mr-0">
              {word.split("").map((char, ci) => (
                <span key={ci} className="char inline-block">
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        {/* Accent line */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#e8471a]" />
          <div className="w-2 h-2 bg-[#e8471a] rotate-45" />
          <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#e8471a]" />
        </div>

        {/* Sub */}
        <p
          ref={subRef}
          className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          Expert diagnostics, precision repairs, and world-class service —
          because your vehicle deserves nothing less.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          <motion.button
            className="hero-cta group flex items-center gap-3 px-8 py-4 bg-[#e8471a] text-white font-semibold text-sm tracking-[0.1em] uppercase rounded-sm hover:bg-[#ff5a28] transition-all duration-300"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Book a Service
            <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
          </motion.button>

          <motion.button
            className="hero-cta group flex items-center gap-3 px-8 py-4 border border-white/20 text-white font-semibold text-sm tracking-[0.1em] uppercase rounded-sm hover:border-white/50 hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Play size={14} className="fill-white" />
            Watch Our Work
          </motion.button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-white/30 text-xs tracking-[0.25em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-10 bg-gradient-to-b from-white/30 to-transparent"
        />
      </div>

      {/* Side text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-4">
        <div
          className="text-white/25 text-xs tracking-[0.3em] uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          Est. 2010 — Karachi, Pakistan
        </div>
        <div className="w-[1px] h-16 bg-white/10" />
      </div>
    </section>
  );
};

export default Hero;