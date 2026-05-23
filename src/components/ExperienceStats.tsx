import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import statsBg from "../assets/images/stats-bg.jpg";

const stats = [
  { value: 5000,  suffix: "+",  label: "Cars Serviced",      desc: "Vehicles successfully repaired and maintained" },
  { value: 15,    suffix: "+",  label: "Years Experience",   desc: "Of automotive expertise in Karachi" },
  { value: 98,    suffix: "%",  label: "Satisfaction Rate",  desc: "Clients who return and recommend us" },
  { value: 20,    suffix: "+",  label: "Expert Technicians", desc: "ASE-certified engineers on our team" },
  { value: 8000,  suffix: "ft²", label: "Workshop Space",   desc: "State-of-the-art service facility" },
  { value: 4.9,   suffix: "★",  label: "Average Rating",    desc: "Across all major review platforms" },
];

const StatCard = ({ stat, index }: { stat: typeof stats[0]; index: number }) => {
  const numRef = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started || !numRef.current) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: stat.value,
      duration: 2,
      delay: index * 0.1,
      ease: "power2.out",
      onUpdate: () => {
        if (!numRef.current) return;
        numRef.current.textContent =
          stat.value % 1 !== 0
            ? obj.val.toFixed(1)
            : Math.round(obj.val).toLocaleString();
      },
    });
  }, [started]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onViewportEnter={() => setStarted(true)}
      className="group text-center border border-white/6 bg-white/2 backdrop-blur-sm rounded-sm p-7 hover:border-[#e8471a]/35 hover:bg-[#e8471a]/4 transition-all duration-300"
    >
      <div className="font-['Bebas_Neue'] text-[clamp(2.5rem,4vw,4rem)] leading-none text-white mb-1 flex items-end justify-center gap-1">
        <span ref={numRef}>0</span>
        <span className="text-[#e8471a] text-[0.65em] mb-1">{stat.suffix}</span>
      </div>
      <p className="text-white font-semibold text-sm tracking-wide mb-1">{stat.label}</p>
      <p className="text-white/35 text-xs leading-relaxed">{stat.desc}</p>
      <div className="mt-4 w-6 h-[2px] bg-[#e8471a]/30 mx-auto group-hover:w-14 group-hover:bg-[#e8471a] transition-all duration-500" />
    </motion.div>
  );
};

const ExperienceStats = () => {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img src={statsBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0a0a0a]/90" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
            The Numbers
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(2.5rem,5vw,4.5rem)] tracking-[0.05em] text-white">
            15 YEARS OF EXCELLENCE
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceStats;