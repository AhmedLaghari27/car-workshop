import { useEffect, useRef } from "react";
import gsap from "gsap";

const brands = [
  "Toyota", "BMW", "Mercedes", "Audi", "Honda",
  "Porsche", "Ford", "Hyundai", "Kia", "Nissan",
  "Volkswagen", "Lexus",
];

const TrustedBrands = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(trackRef.current, {
        x: "-50%",
        duration: 25,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  const duplicated = [...brands, ...brands];

  return (
    <section className="py-16 border-y border-white/5 overflow-hidden relative">
      <div className="absolute inset-0 bg-[#0d0d0d]" />

      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0d0d0d] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0d0d0d] to-transparent z-10" />

      <div className="relative mb-6 text-center z-20">
        <p className="text-white/30 text-xs tracking-[0.3em] uppercase">
          Trusted for all makes &amp; models
        </p>
      </div>

      <div className="relative z-0 overflow-hidden">
        <div ref={trackRef} className="flex items-center gap-16 whitespace-nowrap w-max">
          {duplicated.map((brand, i) => (
            <div key={i} className="flex items-center gap-16">
              <span className="text-white/20 font-['Bebas_Neue'] text-2xl tracking-[0.15em] hover:text-white/60 transition-colors duration-300 cursor-default">
                {brand}
              </span>
              <span className="text-[#e8471a]/40 text-xl">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;