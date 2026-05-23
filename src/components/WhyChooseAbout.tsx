import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";


const perks = [
  { num: "01", title: "No Hidden Charges",    desc: "We provide upfront quotes with zero surprises. What we quote is what you pay." },
  { num: "02", title: "Same-Day Service",      desc: "Most repairs and services are completed within the same day." },
  { num: "03", title: "Warranty on All Work",  desc: "12-month / 12,000 km warranty on all labour and parts." },
  { num: "04", title: "OEM Parts Only",        desc: "We use only genuine OEM or manufacturer-approved parts — never cheap substitutes." },
];

const WhyChooseUsAbout = () => {
  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* Left: Perks */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-5">
              Why Choose Us
            </p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(2.8rem,5vw,5rem)] leading-[0.9] tracking-[0.04em] text-white mb-12">
              THE AUTOFORGE <br />
              <span className="text-[#e8471a]">PROMISE</span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {perks.map((perk, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-5 group"
              >
                <span className="font-['Bebas_Neue'] text-5xl text-[#e8471a]/20 leading-none flex-shrink-0 group-hover:text-[#e8471a]/50 transition-colors duration-300">
                  {perk.num}
                </span>
                <div className="pt-2 border-t border-white/6 flex-1">
                  <h4 className="text-white font-semibold mb-1.5 group-hover:text-[#e8471a] transition-colors duration-300">
                    {perk.title}
                  </h4>
                  <p className="text-white/40 text-sm leading-relaxed">{perk.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-4"
          >
            <Link to="/services">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group flex items-center gap-3 px-7 py-3.5 bg-[#e8471a] text-white font-semibold text-sm tracking-[0.1em] uppercase rounded-sm hover:bg-[#ff5a28] transition-all duration-300"
              >
                Our Services
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>

            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-3 px-7 py-3.5 border border-white/15 text-white/70 hover:text-white hover:border-white/35 text-sm tracking-[0.1em] uppercase font-semibold transition-all duration-300"
              >
                <Phone size={15} />
                Contact Us
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Right: Image */}
        {/* Right: Gradient instead of image */}
<motion.div
  initial={{ opacity: 0, x: 50 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
  className="relative h-[560px] overflow-hidden rounded-sm bg-gradient-to-br from-[#1a0a00] to-[#0a0a0a] border border-white/6 flex items-center justify-center"
>
  {/* Big number decoration */}
  <span className="font-['Bebas_Neue'] text-[12rem] text-[#e8471a]/5 leading-none select-none">
    15
  </span>

  {/* Floating badge */}
  <div className="absolute top-8 right-8 bg-[#0a0a0a]/90 backdrop-blur-md border border-[#e8471a]/30 rounded-sm px-5 py-4 text-center">
    <p className="text-[#e8471a] font-['Bebas_Neue'] text-4xl leading-none">4.9</p>
    <p className="text-white/50 text-xs tracking-[0.15em] uppercase mt-1">Star Rating</p>
  </div>

  <div className="absolute -bottom-4 -left-4 w-28 h-28 border border-[#e8471a]/20 rounded-sm pointer-events-none" />
</motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsAbout;