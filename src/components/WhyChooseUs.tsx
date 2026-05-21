import { motion } from "framer-motion";
import { Shield, Clock, Award, Users } from "lucide-react";
import workshopImg from "../assets/images/workshop.jpg";

const reasons = [
  { icon: Shield,  title: "Certified Experts",    desc: "ASE-certified mechanics with 10+ years of hands-on experience across all makes and models." },
  { icon: Clock,   title: "Fast Turnaround",       desc: "Most repairs completed same-day. We respect your time as much as your vehicle." },
  { icon: Award,   title: "Quality Guaranteed",    desc: "All parts and labour backed by a 12-month / 12,000 km warranty. Zero compromise." },
  { icon: Users,   title: "5,000+ Happy Clients",  desc: "Trusted by thousands of vehicle owners across Karachi with a 4.9-star rating." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  show:   { opacity: 1, x: 0 },
};

const WhyChooseUs = () => {
  return (
    <section className="py-32 bg-[#0d0d0d] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left: Image */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[500px] lg:h-[650px] overflow-hidden rounded-sm"
        >
          <img
            src={workshopImg}
            alt="Workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/60 to-transparent" />

          {/* Badge */}
          <div className="absolute bottom-8 left-8 bg-[#0a0a0a]/90 backdrop-blur-md border border-white/10 rounded-sm px-5 py-4">
            <p className="text-[#e8471a] font-['Bebas_Neue'] text-4xl leading-none">15+</p>
            <p className="text-white/60 text-xs tracking-[0.15em] uppercase mt-1">Years of Mastery</p>
          </div>
        </motion.div>

        {/* Right: Content */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-5">
              Why AutoForge
            </p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(2.8rem,5vw,5rem)] leading-[0.9] tracking-[0.04em] text-white mb-6">
              WE DON'T JUST FIX CARS. <br />
              <span className="text-[#e8471a]">WE ELEVATE THEM.</span>
            </h2>
            <p className="text-white/50 leading-relaxed mb-12 max-w-md">
              Our workshop combines cutting-edge diagnostic technology with old-school
              mechanical mastery. Every vehicle that enters our garage leaves in better
              shape than it arrived.
            </p>
          </motion.div>

          {/* Reasons */}
          <div className="space-y-7">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-5"
                >
                  <div className="w-11 h-11 flex-shrink-0 rounded-sm bg-[#e8471a]/10 border border-[#e8471a]/20 flex items-center justify-center mt-1">
                    <Icon size={18} className="text-[#e8471a]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold tracking-wide mb-1.5">{reason.title}</h4>
                    <p className="text-white/45 text-sm leading-relaxed">{reason.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 w-full h-[1px] bg-gradient-to-r from-[#e8471a]/30 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;