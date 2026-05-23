import { MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const socials = [
  {
    href: "#",
    label: "Instagram",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "Facebook",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "YouTube",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#080808] border-t border-white/5 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-[#e8471a] rounded-sm flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99z" />
                  <circle cx="7.5" cy="14.5" r="1.5" />
                  <circle cx="16.5" cy="14.5" r="1.5" />
                </svg>
              </div>
              <span className="font-['Bebas_Neue'] text-2xl tracking-[0.15em] text-white">
                TORQUE<span className="text-[#e8471a]">GARAGE</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Karachi's most trusted premium auto workshop. Precision engineering,
              genuine parts, and unmatched service since 2010.
            </p>

            {/* Socials */}
            <div className="flex gap-4">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center border border-white/10 text-white/40 hover:text-[#e8471a] hover:border-[#e8471a]/40 transition-all duration-300 rounded-sm"
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold tracking-[0.1em] uppercase text-xs mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Contact Us", path: "/contact" },
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    to={item.path}
                    className="text-white/40 text-sm hover:text-[#e8471a] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-[1px] bg-[#e8471a]/0 group-hover:bg-[#e8471a]/60 transition-all duration-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold tracking-[0.1em] uppercase text-xs mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Engine Repair",
                "Oil Change",
                "Brake Service",
                "Car Diagnostics",
                "Wheel Alignment",
                "Car Detailing",
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    to="/services"
                    className="text-white/40 text-sm hover:text-[#e8471a] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-[1px] bg-[#e8471a]/0 group-hover:bg-[#e8471a]/60 transition-all duration-300" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold tracking-[0.1em] uppercase text-xs mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#e8471a] mt-0.5 flex-shrink-0" />
                <span className="text-white/40 text-sm leading-relaxed">
                  Block 7, PECHS, Karachi, Sindh, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-[#e8471a] flex-shrink-0" />
                <a
                  href="tel:+92300000000"
                  className="text-white/40 text-sm hover:text-white/70 transition-colors"
                >
                  +92 300 000 0000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-[#e8471a] flex-shrink-0" />
                <a
                  href="mailto:info@autoforge.pk"
                  className="text-white/40 text-sm hover:text-white/70 transition-colors"
                >
                  info@torquegarage.pk
                </a>
              </li>
            </ul>

            {/* Working Hours */}
            <div className="mt-6 p-4 border border-white/6 rounded-sm">
              <p className="text-white/30 text-xs tracking-[0.15em] uppercase mb-2">
                Working Hours
              </p>
              <p className="text-white/60 text-sm">Mon – Sat: 8:00 AM – 8:00 PM</p>
              <p className="text-white/40 text-sm">Sunday: 10:00 AM – 4:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs tracking-wide">
            © {new Date().getFullYear()} AutoForge. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item, i) => (
              <a
                key={i}
                href="#"
                className="text-white/25 text-xs hover:text-white/50 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;