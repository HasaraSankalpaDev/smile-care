import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Meet the Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Book Appointment", href: "#appointment" },
];

const services = [
  "General Dentistry",
  "Cosmetic Dentistry",
  "Orthodontics",
  "Teeth Whitening",
  "Pediatric Dentistry",
  "Emergency Care",
];

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

const contactSnippets = [
  { icon: MapPin, text: "1250 Dental Ave, Suite 300, New York, NY" },
  { icon: Phone, text: "+1 (212) 555-0180" },
  { icon: Mail, text: "hello@smilecare.dental" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* ── CTA Band ── */}
      <div className="bg-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-poppins font-bold text-white text-base">
              Ready for a healthier smile?
            </p>
            <p className="font-poppins text-white/70 text-sm">
              Book your appointment today — new patients always welcome.
            </p>
          </div>
          <Link
            href="#appointment"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm font-poppins font-semibold text-sm text-teal-600 bg-white hover:bg-teal-50 transition-colors duration-200 flex-shrink-0"
          >
            Book Appointment
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* ── Main footer ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link
              href="#home"
              className="inline-flex items-center gap-2.5 mb-5 group"
            >
              <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center shadow-md shadow-teal-500/25 group-hover:scale-105 transition-transform duration-200">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2C9.5 2 7 4 7 7c0 2.5 1 4.5 1 4.5S6 13 6 16c0 3 1.5 6 6 6s6-3 6-6c0-3-2-4.5-2-4.5S17 9.5 17 7c0-3-2.5-5-5-5z"
                    fill="white"
                    opacity=".95"
                  />
                </svg>
              </div>
              <span className="font-poppins font-bold text-[17px] tracking-tight">
                <span className="text-teal-400">Smile</span>
                <span className="text-white">Care</span>
              </span>
            </Link>

            <p className="font-poppins text-gray-400 text-sm leading-relaxed mb-6">
              Providing exceptional dental care with a gentle touch since 2009.
              Your smile is our greatest reward.
            </p>

            {/* Contact snippets */}
            <div className="flex flex-col gap-2.5 mb-6">
              {contactSnippets.map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <Icon
                    className="w-3.5 h-3.5 text-teal-500 flex-shrink-0 mt-0.5"
                    strokeWidth={2}
                  />
                  <span className="font-poppins text-xs text-gray-400">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-gray-700 text-gray-500 hover:border-teal-500 hover:text-teal-400 hover:bg-teal-500/10 transition-all duration-200 flex items-center justify-center"
                >
                  <Icon className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block" />

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-white text-xs uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-poppins text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-2.5 h-px bg-teal-500 transition-all duration-200 rounded-full" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-poppins font-semibold text-white text-xs uppercase tracking-widest mb-5">
              Our Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="font-poppins text-sm text-gray-400 hover:text-teal-400 transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-2.5 h-px bg-teal-500 transition-all duration-200 rounded-full" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-poppins text-xs text-gray-500">
            © {new Date().getFullYear()} SmileCare Dental Clinic. All rights
            reserved.
          </p>

          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((item) => (
              <Link
                key={item}
                href="#"
                className="font-poppins text-xs text-gray-500 hover:text-teal-400 transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Developer credit */}
          <Link
            href="https://lanka-web-solutions.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-poppins text-xs text-gray-500 hover:text-teal-400 transition-colors duration-200 group"
          >
            Developed by
            <span className="font-semibold text-teal-500 group-hover:text-teal-400">
              Lanka Web Solutions
            </span>
            <ExternalLink className="w-3 h-3 text-gray-600 group-hover:text-teal-400 transition-colors duration-200" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
