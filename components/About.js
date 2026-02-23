import { Check, Shield, Zap, Heart, Calendar } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "State-of-the-Art Technology",
    description:
      "Digital X-rays, laser dentistry, and 3D imaging for precise care.",
  },
  {
    icon: Heart,
    title: "Gentle, Pain-Free Approach",
    description:
      "We prioritize your comfort with modern anesthesia and calming techniques.",
  },
  {
    icon: Shield,
    title: "Board-Certified Specialists",
    description:
      "Our dentists hold advanced certifications and undergo continuous training.",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling & Insurance",
    description:
      "Evening and weekend slots available. We accept most major insurance plans.",
  },
];

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "8K+", label: "Happy Patients" },
  { value: "98%", label: "Satisfaction Rate" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ── Left: Illustration ── */}
          <div className="relative">
            {/* Main card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-teal-900/10 aspect-[4/3] bg-gradient-to-br from-teal-50 to-teal-100">
              <AboutIllustration />
            </div>

            {/* Decorative corners */}
            <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-2xl bg-teal-600 opacity-10" />
            <div className="absolute -top-4 -left-4 w-14 h-14 rounded-xl border-4 border-teal-400 opacity-20" />

            {/* Floating badge */}
            <div className="absolute top-6 -right-5 bg-white rounded-xl shadow-xl px-5 py-3.5 text-center border border-gray-100">
              <div className="font-poppins text-2xl font-bold text-teal-600 leading-none">
                15+
              </div>
              <div className="font-poppins text-[10px] text-gray-400 font-medium mt-1 leading-snug">
                Years of
                <br />
                Excellence
              </div>
            </div>

            {/* Stats row */}
            <div className="absolute -bottom-6 left-6 right-10 bg-white rounded-xl shadow-lg border border-gray-100 flex divide-x divide-gray-100 px-2 py-3">
              {stats.map((s) => (
                <div key={s.label} className="flex-1 text-center px-3">
                  <div className="font-poppins text-lg font-bold text-teal-600">
                    {s.value}
                  </div>
                  <div className="font-poppins text-[10px] text-gray-400 font-medium leading-tight mt-0.5">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div className="lg:pl-4 pt-8 lg:pt-0">
            {" "}
            <div className="flex justify-start mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                <span className="text-xs font-semibold text-teal-700 uppercase tracking-widest font-poppins">
                  About Us
                </span>
              </div>
            </div>
            <h2 className="font-lora text-3xl sm:text-4xl font-bold text-gray-900 mb-5 leading-snug">
              Your Trusted <span className="text-teal-600">Dental Clinic</span>
            </h2>
            <p className="font-poppins text-gray-500 text-base leading-relaxed mb-4">
              At SmileCare, we believe exceptional dental care goes beyond
              treating teeth — it's about caring for people. Our clinic combines
              advanced technology with a genuinely compassionate approach to
              give you results that look great, feel comfortable, and last a
              lifetime.
            </p>
            <p className="font-poppins text-gray-500 text-base leading-relaxed mb-8">
              Founded in 2009, we've been the trusted smile partner for
              thousands of families. Every patient deserves personalized
              attention, transparent communication, and treatment they can feel
              proud of.
            </p>
            {/* Feature list */}
            <div className="space-y-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 p-3.5 rounded-xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50/50 transition-all duration-200 group"
                  >
                    {/* Icon */}
                    <div className="w-9 h-9 rounded-lg bg-teal-50 group-hover:bg-teal-600 flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                      <Icon
                        className="w-4 h-4 text-teal-600 group-hover:text-white transition-colors duration-200"
                        strokeWidth={2}
                      />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="font-poppins font-semibold text-gray-800 text-sm mb-0.5">
                        {feature.title}
                      </div>
                      <div className="font-poppins text-xs text-gray-400 leading-relaxed">
                        {feature.description}
                      </div>
                    </div>

                    {/* Check */}
                    <div className="w-5 h-5 rounded-full bg-teal-50 group-hover:bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors duration-200">
                      <Check
                        className="w-3 h-3 text-teal-600"
                        strokeWidth={3}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutIllustration() {
  return (
    <svg
      viewBox="0 0 480 360"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="aboutGrad"
          x1="0"
          y1="0"
          x2="480"
          y2="360"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f0fdfa" />
          <stop offset="100%" stopColor="#ccfbf1" />
        </linearGradient>
        <linearGradient
          id="toothGrad"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f0fdfa" />
        </linearGradient>
      </defs>

      <rect width="480" height="360" fill="url(#aboutGrad)" />

      {/* Background circles */}
      <circle cx="400" cy="60" r="80" fill="#0d9488" opacity="0.06" />
      <circle cx="60" cy="300" r="60" fill="#0d9488" opacity="0.05" />

      {/* Dot grid */}
      <pattern
        id="dotgrid"
        x="0"
        y="0"
        width="20"
        height="20"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="2" cy="2" r="1.2" fill="#0d9488" opacity="0.12" />
      </pattern>
      <rect x="280" y="200" width="160" height="130" fill="url(#dotgrid)" />

      {/* Large tooth */}
      <g transform="translate(100, 40)">
        <path
          d="M130 28 C105 28 78 48 72 78 C66 108 70 140 66 168 C62 194 54 214 57 238 C60 262 76 274 94 268 C108 263 118 244 130 244 C142 244 152 263 166 268 C184 274 200 262 203 238 C206 214 198 194 194 168 C190 140 194 108 188 78 C182 48 155 28 130 28Z"
          fill="white"
          stroke="#e2e8f0"
          strokeWidth="1.5"
          filter="drop-shadow(0 8px 32px rgba(13,148,136,0.10))"
        />
        {/* Shine */}
        <path
          d="M100 52 C96 68 98 92 102 110"
          stroke="#ccfbf1"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.9"
        />

        {/* Roots */}
        <path
          d="M94 268 C88 294 84 322 82 342 C80 358 88 366 98 360 C108 354 112 330 118 308 C122 290 126 276 130 270"
          fill="white"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />
        <path
          d="M166 268 C172 294 176 322 178 342 C180 358 172 366 162 360 C152 354 148 330 142 308 C138 290 134 276 130 270"
          fill="white"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />

        {/* Sparkles */}
        {[
          [-40, 80],
          [240, 70],
          [255, 210],
          [-50, 230],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <line
              x1="0"
              y1="-8"
              x2="0"
              y2="8"
              stroke="#0d9488"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.3"
            />
            <line
              x1="-8"
              y1="0"
              x2="8"
              y2="0"
              stroke="#0d9488"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.3"
            />
          </g>
        ))}
      </g>

      {/* Toothbrush */}
      <g transform="translate(330, 80) rotate(25)">
        <rect x="-9" y="0" width="18" height="100" rx="9" fill="#0d9488" />
        <rect x="-9" y="0" width="18" height="45" rx="9" fill="#0f766e" />
        <rect
          x="-12"
          y="-48"
          width="24"
          height="52"
          rx="6"
          fill="white"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />
        {[-7, -2, 3, 8].map((bx) => (
          <g key={bx}>
            <rect
              x={bx}
              y="-46"
              width="2.5"
              height="15"
              rx="1.5"
              fill="#0d9488"
              opacity="0.75"
            />
            <rect
              x={bx}
              y="-46"
              width="2.5"
              height="7"
              rx="1.5"
              fill="#2dd4bf"
              opacity="0.5"
            />
          </g>
        ))}
      </g>

      {/* Toothpaste tube */}
      <g transform="translate(28, 268)">
        <rect x="0" y="0" width="100" height="36" rx="18" fill="#0d9488" />
        <rect x="85" y="5" width="22" height="26" rx="4" fill="#0f766e" />
        <rect x="107" y="11" width="18" height="14" rx="3" fill="#134e4a" />
        <path
          d="M125 18 Q140 13 150 20 Q160 26 170 18"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
        <text
          x="42"
          y="22"
          textAnchor="middle"
          fill="white"
          fontSize="7.5"
          fontFamily="sans-serif"
          fontWeight="700"
          opacity="0.85"
        >
          DENTAL
        </text>
      </g>

      {/* Smile arc */}
      <path
        d="M160 330 Q240 360 320 330"
        stroke="#0d9488"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.18"
      />
    </svg>
  );
}
