import { motion } from "framer-motion";
import workshopImg from "../assets/images/workshop.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0 },
};

const CompanyIntro = () => {
  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Orange glow */}
      <div className="absolute -left-64 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#e8471a]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* Left: Text */}
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-5"
          >
            Company Introduction
          </motion.p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-['Bebas_Neue'] text-[clamp(3rem,5vw,5rem)] leading-[0.9] tracking-[0.04em] text-white mb-8"
          >
            BUILT ON TRUST. <br />
            <span className="text-[#e8471a]">DRIVEN BY PASSION.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/55 leading-relaxed mb-6 text-base"
          >
            Torque Garage was founded with a single mission: to bring world-class
            automotive care to Karachi. We believe every vehicle — whether a
            daily commuter or a luxury sports car — deserves expert attention
            and genuine craftsmanship.
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white/55 leading-relaxed mb-10 text-base"
          >
            Our state-of-the-art facility is equipped with the latest diagnostic
            tools, and our team of certified engineers brings decades of
            combined experience working on every make and model imaginable.
          </motion.p>

          {/* Tags */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-3"
          >
            {["ASE Certified", "Genuine Parts", "Warranty Backed", "All Makes & Models"].map((tag, i) => (
              <span
                key={i}
                className="px-4 py-2 border border-[#e8471a]/30 bg-[#e8471a]/5 text-[#e8471a] text-xs tracking-[0.15em] uppercase rounded-sm"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right: Image with overlay card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative h-[520px] overflow-hidden rounded-sm">
            <img
              src={workshopImg}
              alt="Our Workshop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 to-transparent" />
          </div>

          {/* Floating info card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -bottom-8 -left-8 bg-[#0d0d0d] border border-white/10 rounded-sm p-6 max-w-[220px]"
          >
            <p className="text-[#e8471a] font-['Bebas_Neue'] text-5xl leading-none mb-1">2010</p>
            <p className="text-white/50 text-xs tracking-[0.15em] uppercase leading-relaxed">
              Year Established in Karachi
            </p>
          </motion.div>

          {/* Decorative border */}
          <div className="absolute -top-4 -right-4 w-32 h-32 border border-[#e8471a]/20 rounded-sm pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};

export default CompanyIntro;