// import { Award, Clock } from "lucide-react";

// const team = [
//   {
//     name: "Dr. Sarah Mitchell",
//     role: "General Dentist & Clinic Director",
//     credentials: "DDS, Harvard School of Dental Medicine",
//     experience: "15 years",
//     specialty: "Preventive & restorative dentistry",
//     avatarBg: "#f0fdfa",
//     skinTone: "#f5c5a3",
//     hairColor: "#8B4513",
//   },
//   {
//     name: "Dr. James Thornton",
//     role: "Orthodontist",
//     credentials: "DMD, University of Pennsylvania",
//     experience: "12 years",
//     specialty: "Invisalign & complex malocclusion corrections",
//     avatarBg: "#ccfbf1",
//     skinTone: "#dda07a",
//     hairColor: "#2c1810",
//   },
//   {
//     name: "Dr. Elena Vasquez",
//     role: "Cosmetic & Restorative Dentist",
//     credentials: "DDS, NYU College of Dentistry",
//     experience: "10 years",
//     specialty: "Veneers, implants & smile design",
//     avatarBg: "#e0f7fa",
//     skinTone: "#c8956c",
//     hairColor: "#1a0a00",
//   },
//   {
//     name: "Dr. Marcus Chen",
//     role: "Pediatric Dentist",
//     credentials: "DDS, Columbia University",
//     experience: "8 years",
//     specialty: "Gentle, fun care for young patients",
//     avatarBg: "#b2ebf2",
//     skinTone: "#f0c9a0",
//     hairColor: "#111111",
//   },
// ];

// export default function Team() {
//   return (
//     <section id="team" className="py-24 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="text-center mb-14">
//           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 mb-4">
//             <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
//             <span className="text-xs font-semibold text-teal-700 uppercase tracking-widest font-poppins">
//               Meet the Team
//             </span>
//           </div>
//           <h2 className="font-lora text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
//             Our Expert Dentists
//           </h2>
//           <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
//             Passionate, skilled, and dedicated — our team of specialists is here
//             to give you the best care possible.
//           </p>
//         </div>

//         {/* Cards */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {team.map((member, index) => (
//             <div
//               key={index}
//               className="group relative bg-white rounded-2xl border border-gray-100 hover:border-teal-200 shadow-sm hover:shadow-xl hover:shadow-teal-900/8 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden text-center"
//             >
//               {/* Top accent line */}
//               <div className="absolute top-0 left-0 right-0 h-0.5 bg-teal-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

//               {/* Avatar area */}
//               <div
//                 className="relative pt-8 pb-6 px-6 flex flex-col items-center"
//                 style={{
//                   background: `linear-gradient(160deg, ${member.avatarBg} 0%, white 100%)`,
//                 }}
//               >
//                 <div className="relative">
//                   <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-md">
//                     <DoctorIllustration
//                       skinTone={member.skinTone}
//                       hairColor={member.hairColor}
//                       bg={member.avatarBg}
//                     />
//                   </div>
//                   {/* Teal ring on hover */}
//                   <div className="absolute inset-0 rounded-full border-2 border-teal-400 opacity-0 group-hover:opacity-100 scale-105 transition-all duration-300" />
//                 </div>
//               </div>

//               {/* Info */}
//               <div className="px-5 pb-6">
//                 <h3 className="font-poppins font-bold text-base text-gray-900 mb-0.5">
//                   {member.name}
//                 </h3>
//                 <p className="font-poppins text-xs font-semibold text-teal-600 mb-3">
//                   {member.role}
//                 </p>
//                 <p className="font-poppins text-[11px] text-gray-400 leading-relaxed mb-4">
//                   {member.credentials}
//                 </p>
//                 <div className="flex flex-col gap-2">
//                   <div className="flex items-center gap-1.5 justify-center">
//                     <Clock className="w-3 h-3 text-teal-500 flex-shrink-0" />
//                     <span className="font-poppins text-[11px] font-semibold text-gray-600">
//                       {member.experience} experience
//                     </span>
//                   </div>
//                   <div className="flex items-start gap-1.5 justify-center">
//                     <Award className="w-3 h-3 text-teal-500 flex-shrink-0 mt-0.5" />
//                     <span className="font-poppins text-[11px] text-gray-400 leading-snug">
//                       {member.specialty}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function DoctorIllustration({ skinTone, hairColor, bg }) {
//   return (
//     <svg
//       viewBox="0 0 112 112"
//       className="w-full h-full"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//     >
//       <circle cx="56" cy="56" r="56" fill={bg} />
//       <path
//         d="M20 112 Q28 88 56 84 Q84 88 92 112Z"
//         fill="white"
//         opacity="0.95"
//       />
//       <path
//         d="M32 112 Q38 94 56 90 Q74 94 80 112Z"
//         fill="#0d9488"
//         opacity="0.75"
//       />
//       <path
//         d="M48 96 Q52 104 56 104 Q60 104 64 96"
//         stroke="white"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//         fill="none"
//         opacity="0.6"
//       />
//       <rect x="49" y="68" width="14" height="14" rx="4" fill={skinTone} />
//       <ellipse cx="56" cy="50" rx="20" ry="22" fill={skinTone} />
//       <ellipse cx="56" cy="32" rx="21" ry="14" fill={hairColor} />
//       <ellipse cx="36" cy="46" rx="6" ry="10" fill={hairColor} />
//       <ellipse cx="76" cy="46" rx="6" ry="10" fill={hairColor} />
//       <ellipse cx="48" cy="50" rx="2.5" ry="3" fill="#2d3748" />
//       <ellipse cx="64" cy="50" rx="2.5" ry="3" fill="#2d3748" />
//       <circle cx="49" cy="49" r="1" fill="white" opacity="0.6" />
//       <circle cx="65" cy="49" r="1" fill="white" opacity="0.6" />
//       <path
//         d="M49 60 Q56 66 63 60"
//         stroke="#c97b63"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//         fill="none"
//       />
//       <ellipse
//         cx="56"
//         cy="56"
//         rx="2"
//         ry="1.5"
//         fill={skinTone}
//         stroke="#c8956c"
//         strokeWidth="0.8"
//         opacity="0.6"
//       />
//     </svg>
//   );
// }

import { Award, Clock } from "lucide-react";

const team = [
  {
    name: "Dr. Sarah Mitchell",
    role: "General Dentist & Clinic Director",
    credentials: "DDS, Harvard School of Dental Medicine",
    experience: "15 years",
    specialty: "Preventive & restorative dentistry",
    avatarBg: "#f0fdfa",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Dr. James Thornton",
    role: "Orthodontist",
    credentials: "DMD, University of Pennsylvania",
    experience: "12 years",
    specialty: "Invisalign & complex malocclusion corrections",
    avatarBg: "#ccfbf1",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Dr. Elena Vasquez",
    role: "Cosmetic & Restorative Dentist",
    credentials: "DDS, NYU College of Dentistry",
    experience: "10 years",
    specialty: "Veneers, implants & smile design",
    avatarBg: "#e0f7fa",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Dr. Marcus Chen",
    role: "Pediatric Dentist",
    credentials: "DDS, Columbia University",
    experience: "8 years",
    specialty: "Gentle, fun care for young patients",
    avatarBg: "#b2ebf2",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
            <span className="text-xs font-semibold text-teal-700 uppercase tracking-widest font-poppins">
              Meet the Team
            </span>
          </div>
          <h2 className="font-lora text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Expert Dentists
          </h2>
          <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            Passionate, skilled, and dedicated — our team of specialists is here
            to give you the best care possible.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl border border-gray-100 hover:border-teal-200 shadow-sm hover:shadow-xl hover:shadow-teal-900/8 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden text-center"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-teal-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Avatar area */}
              <div
                className="relative pt-8 pb-6 px-6 flex flex-col items-center"
                style={{
                  background: `linear-gradient(160deg, ${member.avatarBg} 0%, white 100%)`,
                }}
              >
                <div className="relative">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-md">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  {/* Teal ring on hover */}
                  <div className="absolute inset-0 rounded-full border-2 border-teal-400 opacity-0 group-hover:opacity-100 scale-105 transition-all duration-300" />
                </div>
              </div>

              {/* Info */}
              <div className="px-5 pb-6">
                <h3 className="font-poppins font-bold text-base text-gray-900 mb-0.5">
                  {member.name}
                </h3>
                <p className="font-poppins text-xs font-semibold text-teal-600 mb-3">
                  {member.role}
                </p>
                <p className="font-poppins text-[11px] text-gray-400 leading-relaxed mb-4">
                  {member.credentials}
                </p>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 justify-center">
                    <Clock className="w-3 h-3 text-teal-500 flex-shrink-0" />
                    <span className="font-poppins text-[11px] font-semibold text-gray-600">
                      {member.experience} experience
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 justify-center">
                    <Award className="w-3 h-3 text-teal-500 flex-shrink-0 mt-0.5" />
                    <span className="font-poppins text-[11px] text-gray-400 leading-snug">
                      {member.specialty}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
