import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";

const ContactMap = () => {
  return (
    <section className="py-24 bg-[#0d0d0d] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6"
        >
          <div>
            <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              Find Us
            </p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5rem)] leading-[0.9] tracking-[0.04em] text-white">
              OUR <span className="text-[#e8471a]">LOCATION</span>
            </h2>
          </div>

          <a
            href="https://maps.google.com/?q=PECHS+Karachi"
            target="_blank"
            rel="noreferrer"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-6 py-3 bg-[#e8471a] text-white text-sm font-semibold tracking-[0.1em] uppercase rounded-sm hover:bg-[#ff5a28] transition-colors duration-300"
            >
              <Navigation size={15} />
              Get Directions
            </motion.button>
          </a>
        </motion.div>

        {/* Map container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-sm overflow-hidden border border-white/8"
          style={{ height: "450px" }}
        >
          {/* Google Maps Embed — PECHS Karachi */}
          <iframe
            title="AutoForge Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.847!2d67.0646!3d24.8607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e7fc9cdfe25%3A0x7f45f5e9a1c1c1c1!2sPECHS%2C%20Karachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.85) contrast(1.1)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Address overlay card */}
          <div className="absolute bottom-6 left-6 bg-[#0a0a0a]/95 backdrop-blur-md border border-white/10 rounded-sm px-5 py-4 max-w-xs">
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-[#e8471a] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-white font-semibold text-sm mb-1">AutoForge Workshop</p>
                <p className="text-white/45 text-xs leading-relaxed">
                  Block 7, PECHS, Karachi, Sindh, Pakistan
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactMap;