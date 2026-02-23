// components/Hero.js
import Link from "next/link";
import { Calendar, ArrowRight, Star, Shield, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-white pt-16"
      style={{ minHeight: "80vh" }}
    >
      {/* Background — only shows on lg, so it never overlaps mobile text */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-50/60 hidden lg:block" />
        <div className="absolute top-24 right-24 w-72 h-72 rounded-full bg-teal-100/40 blur-3xl hidden lg:block" />
        {/* Dot pattern — bottom-right corner, never near text */}
        <svg
          className="absolute bottom-0 right-0 opacity-[0.06] hidden lg:block"
          width="180"
          height="180"
        >
          <defs>
            <pattern
              id="dots"
              x="0"
              y="0"
              width="18"
              height="18"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.5" fill="#0d9488" />
            </pattern>
          </defs>
          <rect width="180" height="180" fill="url(#dots)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* ── Left Content ── */}
          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-white border border-teal-200 text-teal-700 text-xs font-poppins font-semibold mb-6 tracking-wide uppercase shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse shrink-0" />
              Now Accepting New Patients
            </div>

            {/* Headline */}
            <h1 className="font-poppins text-3xl sm:text-4xl lg:text-[52px] font-bold text-gray-900 leading-[1.15] tracking-tight mb-5">
              Your Smile <span className="text-teal-600">Deserves</span>
              <br className="hidden sm:block" /> the Best Care
            </h1>

            <p className="font-poppins text-gray-500 text-base sm:text-lg leading-relaxed mb-8 max-w-[440px]">
              Experience world-class dental care in a warm, welcoming
              environment. We make every visit comfortable, effective, and
              genuinely joyful.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="#appointment"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm font-poppins font-semibold text-sm text-white bg-teal-600 hover:bg-teal-700 transition-colors duration-200"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                Book Appointment
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm font-poppins font-semibold text-sm text-teal-600 bg-teal-50 hover:bg-teal-100 transition-colors duration-200"
              >
                Our Services
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-stretch w-fit border border-gray-100 rounded-sm divide-x divide-gray-100 bg-white shadow-sm">
              {[
                { value: "15+", label: "Years Exp." },
                { value: "8K+", label: "Patients" },
                { value: "98%", label: "Satisfaction" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="px-4 sm:px-6 py-3 sm:py-4 text-center"
                >
                  <div className="font-poppins text-xl sm:text-2xl font-bold text-teal-600 leading-none">
                    {stat.value}
                  </div>
                  <div className="font-poppins text-[10px] sm:text-xs text-gray-400 font-medium mt-1 whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Visual — hidden on small screens, shows md+ ── */}
          <div className="relative hidden md:flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px]">
              {/* Main illustration card */}
              <div className="relative rounded-sm overflow-hidden aspect-[4/5] bg-teal-50 shadow-2xl shadow-teal-900/10">
                <DentalIllustration />
              </div>

              {/* Floating card — bottom left */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-sm shadow-lg border border-gray-100 px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-teal-600 flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-poppins text-xs font-semibold text-gray-800">
                    Certified Specialists
                  </div>
                  <div className="font-poppins text-[10px] text-gray-400">
                    Board certified dentists
                  </div>
                </div>
              </div>

              {/* Floating card — top right */}
              <div className="absolute -top-4 -right-4 bg-white rounded-sm shadow-lg border border-gray-100 px-3 py-2.5 flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  {["bg-teal-400", "bg-teal-500", "bg-teal-600"].map((c, i) => (
                    <div
                      key={i}
                      className={`w-6 h-6 rounded-full ${c} border-2 border-white`}
                    />
                  ))}
                </div>
                <div>
                  <div className="font-poppins text-[11px] font-semibold text-gray-800 flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    4.9 Rating
                  </div>
                  <div className="font-poppins text-[10px] text-gray-400">
                    2,000+ reviews
                  </div>
                </div>
              </div>

              {/* Floating card — mid right (desktop only) */}
              <div className="absolute top-1/2 -right-6 -translate-y-1/2 bg-teal-600 text-white rounded-sm shadow-lg px-3.5 py-2.5 hidden xl:block">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <Clock className="w-3 h-3 shrink-0" />
                  <span className="font-poppins text-[11px] font-semibold">
                    Open Today
                  </span>
                </div>
                <div className="font-poppins text-[10px] text-teal-100">
                  9:00 AM – 6:00 PM
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DentalIllustration() {
  return (
    <svg
      viewBox="0 0 460 575"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="bgGrad2"
          x1="0"
          y1="0"
          x2="460"
          y2="575"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f0fdfa" />
          <stop offset="100%" stopColor="#ccfbf1" />
        </linearGradient>
      </defs>
      <rect width="460" height="575" fill="url(#bgGrad2)" />
      <circle cx="380" cy="80" r="60" fill="#0d9488" opacity="0.07" />
      <circle cx="60" cy="480" r="80" fill="#0d9488" opacity="0.05" />

      {/* Big tooth */}
      <g transform="translate(130, 80)">
        <path
          d="M100 20 C80 20 60 35 55 60 C50 85 52 110 48 135 C44 158 38 175 40 195 C42 215 55 225 70 220 C82 216 90 200 100 200 C110 200 118 216 130 220 C145 225 158 215 160 195 C162 175 156 158 152 135 C148 110 150 85 145 60 C140 35 120 20 100 20Z"
          fill="white"
          stroke="#e2e8f0"
          strokeWidth="2"
          filter="drop-shadow(0 8px 24px rgba(0,0,0,0.08))"
        />
        <path
          d="M75 40 C70 55 72 75 76 90"
          stroke="#e0f2fe"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M70 220 C65 240 60 265 58 285 C56 300 62 310 72 305 C80 300 84 280 88 260 C92 245 95 235 100 230"
          fill="white"
          stroke="#e2e8f0"
          strokeWidth="2"
        />
        <path
          d="M130 220 C135 240 140 265 142 285 C144 300 138 310 128 305 C120 300 116 280 112 260 C108 245 105 235 100 230"
          fill="white"
          stroke="#e2e8f0"
          strokeWidth="2"
        />
        {[
          { x: -30, y: 60, s: 12 },
          { x: 230, y: 50, s: 9 },
          { x: 240, y: 180, s: 7 },
          { x: -40, y: 200, s: 10 },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x},${p.y})`}>
            <path
              d={`M0 -${p.s} L${p.s * 0.2} -${p.s * 0.2} L${p.s} 0 L${p.s * 0.2} ${p.s * 0.2} L0 ${p.s} L-${p.s * 0.2} ${p.s * 0.2} L-${p.s} 0 L-${p.s * 0.2} -${p.s * 0.2}Z`}
              fill="#0d9488"
              opacity="0.25"
            />
          </g>
        ))}
      </g>

      {/* Toothbrush */}
      <g transform="translate(290, 240) rotate(30)">
        <rect x="-10" y="0" width="20" height="110" rx="10" fill="#0d9488" />
        <rect x="-10" y="0" width="20" height="50" rx="10" fill="#0f766e" />
        <rect
          x="-13"
          y="-50"
          width="26"
          height="55"
          rx="6"
          fill="white"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />
        {[-8, -3, 2, 7].map((x) => (
          <g key={x}>
            <rect
              x={x}
              y="-48"
              width="3"
              height="16"
              rx="1.5"
              fill="#0d9488"
              opacity="0.8"
            />
            <rect
              x={x}
              y="-48"
              width="3"
              height="8"
              rx="1.5"
              fill="#2dd4bf"
              opacity="0.6"
            />
          </g>
        ))}
      </g>

      {/* Toothpaste */}
      <g transform="translate(60, 370)">
        <rect x="0" y="0" width="90" height="38" rx="19" fill="#0d9488" />
        <rect x="75" y="6" width="24" height="26" rx="4" fill="#134e4a" />
        <rect x="99" y="12" width="20" height="14" rx="3" fill="#0f766e" />
        <path
          d="M119 19 Q135 15 145 22 Q155 28 165 20"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <rect
          x="10"
          y="10"
          width="55"
          height="18"
          rx="4"
          fill="white"
          opacity="0.2"
        />
        <text
          x="37"
          y="23"
          textAnchor="middle"
          fill="white"
          fontSize="8"
          fontFamily="sans-serif"
          fontWeight="700"
        >
          DENTAL
        </text>
      </g>

      {/* Teeth row */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${100 + i * 70}, 480)`}>
          <path
            d="M0 0 C-12 0 -18 8 -18 20 C-18 30 -14 38 -10 46 C-7 52 -4 55 0 55 C4 55 7 52 10 46 C14 38 18 30 18 20 C18 8 12 0 0 0Z"
            fill="white"
            stroke="#e2e8f0"
            strokeWidth="1.5"
            opacity="0.9"
          />
        </g>
      ))}

      <ellipse
        cx="230"
        cy="565"
        rx="150"
        ry="8"
        fill="#0d9488"
        opacity="0.06"
      />
    </svg>
  );
}
