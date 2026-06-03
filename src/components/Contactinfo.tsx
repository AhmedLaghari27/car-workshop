import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

const infoCards = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: [
      "AutoForge Workshop",
      "Block 7, PECHS",
      "Karachi, Sindh, Pakistan",
    ],
    action: { label: "Get Directions", href: "https://maps.google.com" },
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: [
      "+92 300 000 0000",
      "+92 21 000 00000",
      "WhatsApp Available",
    ],
    action: { label: "Call Now", href: "tel:+92300000000" },
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: [
      "info@autoforge.pk",
      "bookings@autoforge.pk",
      "support@autoforge.pk",
    ],
    action: { label: "Send Email", href: "mailto:info@autoforge.pk" },
  },
];

const ContactInfo = () => {
  return (
    <section className="py-20 bg-[#0d0d0d] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {infoCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="group bg-[#111] border border-white/6 hover:border-[#e8471a]/30 rounded-sm p-8 transition-all duration-300 flex flex-col"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-sm bg-[#e8471a]/10 border border-[#e8471a]/20 flex items-center justify-center mb-6 group-hover:bg-[#e8471a] transition-colors duration-300">
                  <Icon size={20} className="text-[#e8471a] group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className="text-white font-semibold text-lg mb-4 tracking-wide">
                  {card.title}
                </h3>

                {/* Lines */}
                <div className="space-y-1.5 mb-8 flex-1">
                  {card.lines.map((line, j) => (
                    <p key={j} className={`text-sm leading-relaxed ${j === 0 ? "text-white/70 font-medium" : "text-white/35"}`}>
                      {line}
                    </p>
                  ))}
                </div>

                {/* Action */}
                <a
                  href={card.action.href}
                  target={card.title === "Visit Us" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#e8471a] text-sm font-semibold tracking-wide hover:gap-3 transition-all duration-300"
                >
                  {card.action.label}
                  <span>→</span>
                </a>

                {/* Bottom accent */}
                <div className="mt-6 w-full h-[1px] bg-gradient-to-r from-[#e8471a]/0 via-[#e8471a]/0 to-[#e8471a]/0 group-hover:from-transparent group-hover:via-[#e8471a]/30 group-hover:to-transparent transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;