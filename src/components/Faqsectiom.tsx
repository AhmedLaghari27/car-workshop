import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Do I need to book an appointment in advance?",
    a: "Walk-ins are always welcome, but we strongly recommend booking in advance to guarantee your preferred time slot and minimise waiting time. You can book online, call us, or send a WhatsApp message.",
  },
  {
    q: "How long does a typical service take?",
    a: "It depends on the service. An oil change takes around 45 minutes, while a full engine repair can take 1–3 days. We'll give you an accurate time estimate after the initial inspection.",
  },
  {
    q: "Do you use genuine OEM parts?",
    a: "Yes, always. We only use OEM (Original Equipment Manufacturer) or manufacturer-approved parts. We never use cheap aftermarket substitutes that could compromise your vehicle's safety or performance.",
  },
  {
    q: "What warranty do you offer on your services?",
    a: "We offer a 12-month / 12,000 km warranty on all major repairs and services. Some services like oil changes carry a 3-month warranty. Full details are provided on your service invoice.",
  },
  {
    q: "Can you service European and luxury vehicles?",
    a: "Absolutely. Our technicians are trained and certified to work on all makes and models — including BMW, Mercedes, Audi, Porsche, Volkswagen, and more. We have the diagnostic tools specific to European vehicles.",
  },
  {
    q: "Do you provide a courtesy vehicle while mine is being serviced?",
    a: "We don't currently offer courtesy vehicles, but we can help arrange a drop-off and pick-up if needed. Our workshop also has a comfortable waiting area with WiFi for shorter services.",
  },
  {
    q: "How do I know what's wrong with my car before I come in?",
    a: "You don't need to know — that's our job. Simply describe any symptoms you've noticed (sounds, warning lights, performance issues) when you book. Our free diagnostic check will identify exactly what's going on.",
  },
  {
    q: "Can I get a price estimate before committing to a repair?",
    a: "Yes, always. We provide a full written quote after the inspection and never begin any work without your explicit approval. There are zero hidden charges — what we quote is what you pay.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-32 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
            Got Questions?
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-white">
            FREQUENTLY ASKED <br />
            <span className="text-[#e8471a]">QUESTIONS</span>
          </h2>
          <p className="text-white/40 text-sm mt-4 max-w-md mx-auto leading-relaxed">
            Can't find your answer below? Call us or send a message —
            we're happy to help.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`border rounded-sm overflow-hidden transition-colors duration-300 ${
                  isOpen ? "border-[#e8471a]/40 bg-[#0f0f0f]" : "border-white/6 bg-[#0d0d0d] hover:border-white/12"
                }`}
              >
                {/* Question */}
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left"
                >
                  <span className={`text-sm font-medium leading-relaxed transition-colors duration-300 ${
                    isOpen ? "text-[#e8471a]" : "text-white/80"
                  }`}>
                    {faq.q}
                  </span>
                  <div className={`w-7 h-7 rounded-sm flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    isOpen ? "bg-[#e8471a]" : "bg-white/5 border border-white/10"
                  }`}>
                    {isOpen
                      ? <Minus size={14} className="text-white" />
                      : <Plus size={14} className="text-white/60" />
                    }
                  </div>
                </button>

                {/* Answer */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t border-white/5">
                        <p className="text-white/50 text-sm leading-relaxed pt-4">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 text-center p-8 border border-white/6 bg-[#0d0d0d] rounded-sm"
        >
          <p className="text-white/60 text-sm mb-4">
            Still have questions? We're just a call away.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+92300000000"
              className="px-6 py-3 bg-[#e8471a] text-white text-sm font-semibold tracking-[0.1em] uppercase rounded-sm hover:bg-[#ff5a28] transition-colors duration-300"
            >
              Call Us
            </a>
            <a
              href="mailto:info@autoforge.pk"
              className="px-6 py-3 border border-white/15 text-white/70 text-sm font-semibold tracking-[0.1em] uppercase rounded-sm hover:border-white/30 hover:text-white transition-all duration-300"
            >
              Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;