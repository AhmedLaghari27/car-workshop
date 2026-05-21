import { motion } from "framer-motion";
import {
  Wrench, Droplets, Circle, Activity,
  Battery, AlignCenter, Wind, Sparkles,
} from "lucide-react";

import engineImg    from "../assets/images/engine.jpg";
import oilImg       from "../assets/images/oil.jpg";
import brakesImg    from "../assets/images/brakes.jpg";
import diagnosticsImg from "../assets/images/diagnostics.jpg";
import detailingImg from "../assets/images/detailing.jpg";
import workshopImg  from "../assets/images/workshop.jpg";

const services = [
  { icon: Wrench,      title: "Engine Repair",       desc: "Complete diagnostics and engine overhaul by certified technicians.",          image: engineImg },
  { icon: Droplets,    title: "Oil Change",           desc: "Premium synthetic oil change with multi-point inspection included.",          image: oilImg },
  { icon: Circle,      title: "Brake Service",        desc: "Full brake system inspection, pad replacement and rotor resurfacing.",        image: brakesImg },
  { icon: Activity,    title: "Car Diagnostics",      desc: "Advanced OBD-II scanning and full electronic systems check.",                 image: diagnosticsImg },
  { icon: Battery,     title: "Battery Replacement",  desc: "Fast battery testing and replacement with top-tier brands.",                  image: workshopImg },
  { icon: AlignCenter, title: "Wheel Alignment",      desc: "Laser-precise 4-wheel alignment for smooth, safe handling.",                  image: workshopImg },
  { icon: Wind,        title: "AC Repair",            desc: "Complete A/C system service, recharge and compressor repair.",                image: diagnosticsImg },
  { icon: Sparkles,    title: "Car Detailing",        desc: "Interior & exterior detailing that restores your car's showroom finish.",     image: detailingImg },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0 },
};

const ServicesPreview = () => {
  return (
    <section className="py-32 px-6 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
        >
          <div>
            <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              What We Do
            </p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-white">
              Our <br />
              <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)", color: "transparent" }}>
                Services
              </span>
            </h2>
          </div>
          <p className="text-white/50 max-w-sm text-base leading-relaxed md:text-right">
            From routine maintenance to complex repairs — we handle every aspect
            of your vehicle with uncompromising precision.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-sm cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                </div>

                {/* Text */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-sm bg-[#e8471a]/20 border border-[#e8471a]/30 flex items-center justify-center group-hover:bg-[#e8471a] transition-colors duration-300">
                      <Icon size={14} className="text-[#e8471a] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-white font-semibold text-sm tracking-wide">{service.title}</h3>
                  </div>
                  <p className="text-white/55 text-xs leading-relaxed">{service.desc}</p>
                </div>

                <div className="absolute inset-0 border border-white/5 group-hover:border-[#e8471a]/30 transition-colors duration-300 rounded-sm pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

        {/* View all */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <button className="px-10 py-4 border border-white/15 text-white/70 hover:text-white hover:border-[#e8471a]/50 text-sm tracking-[0.1em] uppercase font-semibold transition-all duration-300">
            View All Services
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;