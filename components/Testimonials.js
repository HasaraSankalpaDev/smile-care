import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    text: "I was terrified of dentists my whole life, but SmileCare completely changed that. Dr. Mitchell was so gentle and patient. My teeth have never looked or felt better. I actually look forward to my appointments now!",
    name: "Amanda R.",
    years: "4 years",
    rating: 5,
    initials: "AR",
    avatarBg: "#ccfbf1",
    avatarText: "#0f766e",
  },
  {
    text: "Got Invisalign with Dr. Thornton and the results are incredible. The process was seamless, the team was always supportive, and my confidence has skyrocketed. Best investment I've ever made in myself.",
    name: "David K.",
    years: "2 years",
    rating: 5,
    initials: "DK",
    avatarBg: "#0d9488",
    avatarText: "#ffffff",
  },
  {
    text: "Brought my kids here for the first time and Dr. Chen was absolutely wonderful with them. They left the clinic smiling and actually asked when they could come back! Such a family-friendly, professional practice.",
    name: "Maria S.",
    years: "3 years",
    rating: 5,
    initials: "MS",
    avatarBg: "#f0fdfa",
    avatarText: "#0f766e",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
            <span className="text-xs font-semibold text-teal-700 uppercase tracking-widest font-poppins">
              Patient Stories
            </span>
          </div>
          <h2 className="font-lora text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Our Patients Say
          </h2>
          <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            Don't take our word for it — hear from the thousands of smiles we've
            helped transform.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/8 transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-teal-500 rounded-t-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-teal-500 text-teal-500"
                  />
                ))}
              </div>

              {/* Quote icon */}
              <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center mb-4">
                <Quote className="w-4 h-4 text-teal-500" />
              </div>

              {/* Text */}
              <p className="font-poppins text-gray-600 text-sm leading-relaxed italic flex-1 mb-6">
                "{t.text}"
              </p>

              {/* Footer */}
              <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                {/* Avatar — initials */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-poppins font-bold text-sm border-2 border-white shadow-sm"
                  style={{ background: t.avatarBg, color: t.avatarText }}
                >
                  {t.initials}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-poppins font-semibold text-sm text-gray-800 truncate">
                    {t.name}
                  </div>
                  <div className="font-poppins text-xs text-gray-400">
                    Patient for {t.years}
                  </div>
                </div>

                {/* Verified badge */}
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 flex-shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  <span className="font-poppins text-[10px] font-semibold text-teal-700">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating summary */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-6 bg-white border border-gray-100 rounded-2xl px-8 py-5 shadow-sm divide-x divide-gray-100">
            {[
              { value: "4.9", label: "Average Rating" },
              { value: "2,000+", label: "Google Reviews" },
              { value: "98%", label: "Recommend Us" },
            ].map((s, i) => (
              <div key={i} className={`text-center ${i > 0 ? "pl-6" : ""}`}>
                <div className="font-poppins text-xl font-bold text-teal-600">
                  {s.value}
                </div>
                <div className="font-poppins text-xs text-gray-400 font-medium mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
