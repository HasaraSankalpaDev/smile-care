"use client";
import { useState } from "react";
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle,
  Stethoscope,
} from "lucide-react";

const services = [
  "General Dentistry",
  "Cosmetic Dentistry",
  "Orthodontics",
  "Teeth Whitening",
  "Pediatric Dentistry",
  "Emergency Care",
];

const times = [
  "Morning (9am – 12pm)",
  "Afternoon (12pm – 4pm)",
  "Evening (4pm – 7pm)",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  time: times[0],
  message: "",
};

export default function Appointment() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Please enter your name.";
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      e.email = "Please enter a valid email.";
    if (!formData.phone.trim()) e.phone = "Please enter your phone number.";
    if (!formData.date) e.date = "Please select a date.";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      setSuccess(true);
      setFormData({ ...initialForm, time: times[0] });
      setErrors({});
      setTimeout(() => setSuccess(false), 6000);
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: null }));
  };

  const inputBase =
    "w-full pl-10 pr-4 py-3 rounded-sm border text-sm font-poppins text-gray-700 placeholder-gray-300 outline-none transition-all duration-200 focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 bg-white";
  const inputError = "border-red-300 focus:ring-red-200 focus:border-red-400";
  const inputNormal = "border-gray-200 hover:border-teal-300";

  return (
    <section
      id="appointment"
      className="py-24 relative overflow-hidden bg-teal-600"
    >
      {/* Dot pattern background */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal-500/30 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-teal-700/40 blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="text-xs font-semibold text-white uppercase tracking-widest font-poppins">
              Book a Visit
            </span>
          </div>
          <h2 className="font-lora text-3xl sm:text-4xl font-bold text-white mb-3">
            Request an Appointment
          </h2>
          <p className="font-poppins text-white/65 text-sm">
            Fill in your details and we'll confirm your appointment within 24
            hours.
          </p>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl shadow-2xl shadow-teal-900/30 p-8 sm:p-10">
          {success ? (
            <div className="flex flex-col items-center justify-center py-10 text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-poppins font-bold text-lg text-gray-900">
                Appointment Requested!
              </h3>
              <p className="font-poppins text-sm text-gray-500 max-w-xs">
                Thank you, {formData.name || "there"}! We'll confirm your
                appointment within 24 hours.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-2 px-5 py-2.5 rounded-sm text-sm font-semibold font-poppins text-white bg-teal-600 hover:bg-teal-700 transition-colors duration-200"
              >
                Book Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                {/* Full Name */}
                <Field label="Full Name" required error={errors.name}>
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                  />
                </Field>

                {/* Email */}
                <Field label="Email Address" required error={errors.email}>
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                  />
                </Field>

                {/* Phone */}
                <Field label="Phone Number" required error={errors.phone}>
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
                  />
                </Field>

                {/* Service */}
                <Field label="Service Needed">
                  <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <select
                    id="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`${inputBase} ${inputNormal} appearance-none cursor-pointer`}
                  >
                    <option value="">Select a service…</option>
                    {services.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>

                {/* Date */}
                <Field label="Preferred Date" required error={errors.date}>
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input
                    type="date"
                    id="date"
                    value={formData.date}
                    onChange={handleChange}
                    className={`${inputBase} ${errors.date ? inputError : inputNormal}`}
                  />
                </Field>

                {/* Time */}
                <Field label="Preferred Time">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <select
                    id="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={`${inputBase} ${inputNormal} appearance-none cursor-pointer`}
                  >
                    {times.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-poppins">
                  Message / Notes
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-gray-300" />
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Any additional information, concerns, or special requests…"
                    className={`w-full pl-10 pr-4 py-3 rounded-sm border text-sm font-poppins text-gray-700 placeholder-gray-300 outline-none transition-all duration-200 focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 resize-none ${inputNormal}`}
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-sm font-poppins font-semibold text-sm text-white bg-teal-600 hover:bg-teal-700 transition-colors duration-200 shadow-md shadow-teal-900/20"
              >
                Confirm Appointment Request
              </button>

              <p className="font-poppins text-center text-xs text-gray-400 mt-4">
                We'll reach out within 24 hours to confirm your visit.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── Reusable field wrapper ── */
function Field({ label, required, error, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-poppins">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <div className="relative">{children}</div>
      {error && (
        <p className="font-poppins text-red-400 text-xs mt-1">{error}</p>
      )}
    </div>
  );
}
