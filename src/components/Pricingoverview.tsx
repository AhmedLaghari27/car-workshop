import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    tag: "Essential Care",
    price: "2,500",
    desc: "Perfect for routine maintenance and quick turnaround services.",
    features: [
      "Oil & filter change",
      "Tyre pressure check",
      "Fluid top-up",
      "30-point inspection",
      "Wash & vacuum",
    ],
    cta: "Book Basic",
    highlight: false,
  },
  {
    name: "Standard",
    tag: "Most Popular",
    price: "7,500",
    desc: "Comprehensive service for drivers who want complete peace of mind.",
    features: [
      "Everything in Basic",
      "Brake inspection & pad check",
      "Battery & alternator test",
      "AC performance check",
      "Wheel alignment check",
      "Full diagnostic scan",
    ],
    cta: "Book Standard",
    highlight: true,
  },
  {
    name: "Premium",
    tag: "Full Package",
    price: "18,000",
    desc: "The full AutoForge experience — top to bottom, inside and out.",
    features: [
      "Everything in Standard",
      "Full engine service",
      "Transmission fluid change",
      "Professional detailing",
      "Ceramic coating (basic)",
      "12-month warranty",
      "Priority booking",
    ],
    cta: "Book Premium",
    highlight: false,
  },
];

const PricingOverview = () => {
  return (
    <section className="py-32 bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#e8471a]/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
            Transparent Pricing
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-white">
            SERVICE <span className="text-[#e8471a]">PACKAGES</span>
          </h2>
          <p className="text-white/40 text-sm mt-4 max-w-md mx-auto leading-relaxed">
            No hidden fees. No surprises. Choose the package that fits your needs
            — or let us build a custom quote for your vehicle.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-sm p-8 flex flex-col transition-all duration-300 ${
                plan.highlight
                  ? "bg-[#e8471a] border border-[#e8471a]"
                  : "bg-[#111] border border-white/6 hover:border-white/15"
              }`}
            >
              {/* Popular badge */}
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-[#e8471a] text-[10px] font-bold tracking-[0.2em] uppercase px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              {/* Tag */}
              <p className={`text-xs tracking-[0.2em] uppercase font-semibold mb-4 ${plan.highlight ? "text-white/70" : "text-[#e8471a]"}`}>
                {plan.tag}
              </p>

              {/* Name */}
              <h3 className={`font-['Bebas_Neue'] text-4xl tracking-[0.05em] mb-2 ${plan.highlight ? "text-white" : "text-white"}`}>
                {plan.name}
              </h3>

              {/* Price */}
              <div className="flex items-end gap-1 mb-4">
                <span className={`text-sm font-medium ${plan.highlight ? "text-white/70" : "text-white/50"}`}>PKR</span>
                <span className={`font-['Bebas_Neue'] text-5xl leading-none ${plan.highlight ? "text-white" : "text-white"}`}>
                  {plan.price}
                </span>
              </div>

              <p className={`text-sm leading-relaxed mb-8 ${plan.highlight ? "text-white/70" : "text-white/40"}`}>
                {plan.desc}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-sm flex items-center justify-center flex-shrink-0 ${
                      plan.highlight ? "bg-white/20" : "bg-[#e8471a]/15 border border-[#e8471a]/30"
                    }`}>
                      <Check size={11} className={plan.highlight ? "text-white" : "text-[#e8471a]"} />
                    </div>
                    <span className={`text-sm ${plan.highlight ? "text-white/80" : "text-white/55"}`}>{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-3.5 text-sm font-semibold tracking-[0.1em] uppercase rounded-sm transition-all duration-300 ${
                  plan.highlight
                    ? "bg-white text-[#e8471a] hover:bg-white/90"
                    : "bg-[#e8471a] text-white hover:bg-[#ff5a28]"
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Custom quote note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-white/30 text-sm mt-8"
        >
          Need something specific?{" "}
          <a href="/contact" className="text-[#e8471a] hover:text-[#ff5a28] transition-colors underline underline-offset-4">
            Contact us for a custom quote
          </a>
        </motion.p>
      </div>
    </section>
  );
};

export default PricingOverview;