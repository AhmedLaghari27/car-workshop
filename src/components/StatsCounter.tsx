import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import statsBg from "../assets/images/stats-bg.jpg";

const stats = [
  { value: 5000, suffix: "+",  label: "Cars Serviced" },
  { value: 15,   suffix: "+",  label: "Years Experience" },
  { value: 98,   suffix: "%",  label: "Satisfaction Rate" },
  { value: 24,   suffix: "/7", label: "Support Available" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0 },
};

const StatCard = ({ stat, index }: { stat: typeof stats[0]; index: number }) => {
  const numRef   = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started || !numRef.current) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: stat.value,
      duration: 2.2,
      delay: index * 0.15,
      ease: "power2.out",
      onUpdate: () => {
        if (numRef.current)
          numRef.current.textContent = Math.round(obj.val).toLocaleString();
      },
    });
  }, [started]);

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onViewportEnter={() => setStarted(true)}
      className="group text-center"
    >
      <div className="border border-white/8 bg-white/3 backdrop-blur-sm rounded-sm p-8 hover:border-[#e8471a]/40 hover:bg-[#e8471a]/5 transition-all duration-300">
        <div className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5rem)] leading-none text-white mb-2 flex items-end justify-center gap-1">
          <span ref={numRef}>0</span>
          <span className="text-[#e8471a] text-[0.7em] mb-1">{stat.suffix}</span>
        </div>
        <p className="text-white/45 text-sm tracking-[0.15em] uppercase font-medium">
          {stat.label}
        </p>
        <div className="mt-4 w-8 h-[2px] bg-[#e8471a]/30 mx-auto group-hover:w-16 group-hover:bg-[#e8471a] transition-all duration-500" />
      </div>
    </motion.div>
  );
};

const StatsCounter = () => {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0">
        <img src={statsBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0a0a0a]/88" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
            By The Numbers
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(2.5rem,5vw,4.5rem)] tracking-[0.05em] text-white">
            Our Track Record Speaks
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;