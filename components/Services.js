import Link from "next/link";
import { Shield, Sparkles, Move, Sun, Heart, Zap } from "lucide-react";

const services = [
  {
    icon: Shield,
    title: "General Dentistry",
    description:
      "Comprehensive exams, cleanings, fillings, and preventive care to maintain your optimal oral health year-round.",
    link: "#appointment",
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    description:
      "Veneers, bonding, smile makeovers, and more — crafted to enhance your natural beauty and boost your confidence.",
    link: "#appointment",
  },
  {
    icon: Move,
    title: "Orthodontics",
    description:
      "Traditional braces and Invisalign clear aligners to straighten teeth and correct bite issues at any age.",
    link: "#appointment",
  },
  {
    icon: Sun,
    title: "Teeth Whitening",
    description:
      "Professional in-office whitening treatments that brighten your smile up to 8 shades in a single appointment.",
    link: "#appointment",
  },
  {
    icon: Heart,
    title: "Pediatric Dentistry",
    description:
      "Fun, gentle, and reassuring dental care for children from infancy through adolescence in a kid-friendly environment.",
    link: "#appointment",
  },
  {
    icon: Zap,
    title: "Emergency Care",
    description:
      "Same-day emergency appointments for toothaches, broken teeth, and dental trauma. We're here when you need us most.",
    link: "#appointment",
    highlight: true,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
            <span className="text-xs font-semibold text-teal-700 uppercase tracking-widest font-poppins">
              What We Offer
            </span>
          </div>
          <h2 className="font-lora text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Dental Services
          </h2>
          <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            Comprehensive dental care tailored to your needs, from routine
            cleanings to complete smile transformations.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group relative rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                  service.highlight
                    ? "bg-teal-600 text-white shadow-lg shadow-teal-900/20"
                    : "bg-white shadow-sm border border-gray-100 hover:border-teal-100"
                }`}
              >
                {/* Top accent line on hover (non-highlight cards) */}
                {!service.highlight && (
                  <div className="absolute top-0 left-7 right-7 h-0.5 bg-teal-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                )}

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-200 ${
                    service.highlight
                      ? "bg-white/15 group-hover:bg-white/25"
                      : "bg-teal-50 group-hover:bg-teal-600"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 transition-colors duration-200 ${
                      service.highlight
                        ? "text-white"
                        : "text-teal-600 group-hover:text-white"
                    }`}
                    strokeWidth={2}
                  />
                </div>

                {/* Title */}
                <h3
                  className={`font-poppins font-semibold text-base mb-2 ${
                    service.highlight ? "text-white" : "text-gray-900"
                  }`}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className={`font-poppins text-sm leading-relaxed mb-6 ${
                    service.highlight ? "text-white/70" : "text-gray-400"
                  }`}
                >
                  {service.description}
                </p>

                {/* CTA */}
                <Link
                  href={service.link}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold font-poppins transition-all duration-200 ${
                    service.highlight
                      ? "text-white/80 hover:text-white"
                      : "text-teal-600 hover:gap-2.5"
                  }`}
                >
                  Book Appointment
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="font-poppins text-sm text-gray-400 mb-4">
            Not sure which service you need?
          </p>
          <Link
            href="#appointment"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm font-poppins font-semibold text-sm text-white bg-teal-600 hover:bg-teal-700 transition-colors duration-200"
          >
            Book a Free Consultation
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
