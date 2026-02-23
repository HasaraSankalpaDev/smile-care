import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import Link from "next/link";

const contactInfo = [
  {
    icon: MapPin,
    title: "Clinic Address",
    primary: "1250 Dental Avenue, Suite 300",
    secondary: "New York, NY 10001, USA",
  },
  {
    icon: Phone,
    title: "Phone",
    primary: "+1 (212) 555-0180",
    secondary: "Mon–Fri 8am – 7pm · Sat 9am – 4pm",
  },
  {
    icon: Mail,
    title: "Email",
    primary: "hello@smilecare.dental",
    secondary: "We respond within 24 hours",
  },
];

const hours = [
  { day: "Monday – Friday", time: "8:00 AM – 7:00 PM" },
  { day: "Saturday", time: "9:00 AM – 4:00 PM" },
  { day: "Sunday", time: "Closed", closed: true },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
            <span className="text-xs font-semibold text-teal-700 uppercase tracking-widest font-poppins">
              Get In Touch
            </span>
          </div>
          <h2 className="font-lora text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Find Us & Contact Us
          </h2>
          <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            We'd love to hear from you. Visit us, call, or send an email — we're
            always here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* ── Left: Info + Hours ── */}
          <div className="flex flex-col gap-4">
            {/* Contact cards */}
            {contactInfo.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 hover:border-teal-200 bg-white hover:bg-teal-50/40 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-50 group-hover:bg-teal-600 flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                    <Icon
                      className="w-4.5 h-4.5 text-teal-600 group-hover:text-white transition-colors duration-200"
                      strokeWidth={2}
                    />
                  </div>
                  <div>
                    <div className="font-poppins font-semibold text-gray-900 text-sm mb-0.5">
                      {item.title}
                    </div>
                    <div className="font-poppins text-gray-600 text-sm">
                      {item.primary}
                    </div>
                    <div className="font-poppins text-gray-400 text-xs mt-0.5">
                      {item.secondary}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Hours card */}
            <div className="p-5 rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-teal-600" strokeWidth={2} />
                </div>
                <span className="font-poppins font-semibold text-gray-900 text-sm">
                  Opening Hours
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                {hours.map((h, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="font-poppins text-sm text-gray-500">
                      {h.day}
                    </span>
                    <span
                      className={`font-poppins text-sm font-semibold ${h.closed ? "text-red-400" : "text-gray-800"}`}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Today open indicator */}
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <span className="font-poppins text-xs font-semibold text-teal-600">
                  Open Today · Closes 7:00 PM
                </span>
              </div>
            </div>
          </div>

          {/* ── Right: Map ── */}
          <div className="relative rounded-2xl overflow-hidden border border-gray-100 shadow-lg aspect-[4/3]">
            <MapIllustration />

            {/* Address overlay */}
            <div className="absolute top-4 left-4 bg-white rounded-xl shadow-md border border-gray-100 px-4 py-3 flex items-center gap-2.5 max-w-[220px]">
              <div className="w-7 h-7 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-3.5 h-3.5 text-white" />
              </div>
              <div>
                <div className="font-poppins text-[11px] font-bold text-gray-800">
                  SmileCare Dental
                </div>
                <div className="font-poppins text-[10px] text-gray-400 leading-snug">
                  1250 Dental Ave, New York
                </div>
              </div>
            </div>

            {/* Open in Maps CTA */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
              <Link
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-sm font-semibold font-poppins text-white bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-900/25 transition-colors duration-200"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open in Maps
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MapIllustration() {
  return (
    <svg
      viewBox="0 0 480 360"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="480" height="360" fill="#f0fdfa" />

      {/* Grid roads */}
      <rect x="0" y="78" width="480" height="14" fill="white" rx="2" />
      <rect x="0" y="168" width="480" height="10" fill="white" rx="2" />
      <rect x="0" y="248" width="480" height="14" fill="white" rx="2" />
      <rect x="98" y="0" width="12" height="360" fill="white" rx="2" />
      <rect x="228" y="0" width="14" height="360" fill="white" rx="2" />
      <rect x="358" y="0" width="10" height="360" fill="white" rx="2" />

      {/* City blocks */}
      {[
        [14, 14, 78, 58],
        [116, 14, 106, 58],
        [14, 98, 78, 64],
        [116, 98, 106, 64],
        [248, 14, 104, 58],
        [374, 14, 92, 58],
        [248, 98, 104, 64],
        [374, 98, 92, 64],
        [14, 178, 78, 64],
        [116, 178, 106, 64],
        [248, 178, 104, 64],
        [374, 178, 92, 64],
        [14, 268, 78, 80],
        [116, 268, 106, 80],
        [248, 268, 104, 80],
        [374, 268, 92, 80],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill="#e2f8f5" />
      ))}

      {/* Highlighted block (clinic location) */}
      <rect x="248" y="98" width="104" height="64" rx="4" fill="#99f6e4" />

      {/* Pin pulse */}
      <circle cx="300" cy="130" r="28" fill="#0d9488" opacity="0.10" />
      <circle cx="300" cy="130" r="18" fill="#0d9488" opacity="0.15" />

      {/* Pin */}
      <path
        d="M300 108 C291 108 284 115 284 124 C284 136 300 150 300 150 C300 150 316 136 316 124 C316 115 309 108 300 108Z"
        fill="#0d9488"
        filter="drop-shadow(0 4px 8px rgba(13,148,136,0.35))"
      />
      <circle cx="300" cy="124" r="5" fill="white" />
    </svg>
  );
}
