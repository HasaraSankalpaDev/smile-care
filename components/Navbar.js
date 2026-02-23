"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = [
    "Home",
    "About",
    "Services",
    "Team",
    "Testimonials",
    "Contact",
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
            : "bg-white/70 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="#home"
              className="flex items-center gap-2.5 group shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center shadow-md shadow-teal-500/25 group-hover:scale-105 transition-transform duration-200">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2C9.5 2 7 4 7 7c0 2.5 1 4.5 1 4.5S6 13 6 16c0 3 1.5 6 6 6s6-3 6-6c0-3-2-4.5-2-4.5S17 9.5 17 7c0-3-2.5-5-5-5z"
                    fill="white"
                    opacity=".95"
                  />
                  <circle
                    cx="9.5"
                    cy="8.5"
                    r="1"
                    fill="rgba(255,255,255,0.5)"
                  />
                  <circle
                    cx="14.5"
                    cy="8.5"
                    r="1"
                    fill="rgba(255,255,255,0.5)"
                  />
                </svg>
              </div>
              <div className="leading-none">
                <span className="font-poppins font-bold text-[17px] tracking-tight">
                  <span className="text-teal-600">Smile</span>
                  <span className="text-gray-800">Care</span>
                </span>
                <p className="font-poppins text-[10px] text-gray-400 font-medium tracking-widest uppercase hidden sm:block">
                  Dental Clinic
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="relative px-3.5 py-2 text-sm font-poppins font-medium text-gray-600 hover:text-teal-600 rounded-lg hover:bg-teal-50 transition-all duration-200 group"
                >
                  {link}
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-teal-500 rounded-full group-hover:w-4 transition-all duration-300" />
                </Link>
              ))}
            </div>

            {/* CTAs + Mobile Toggle */}
            <div className="hidden md:flex items-center gap-2">
              {/* Secondary: Call Us — plain color, rounded-sm */}
              <Link
                href="tel:+1234567890"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm text-sm font-poppins font-semibold text-teal-600 bg-teal-50 hover:bg-teal-100 transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                Call Us
              </Link>

              {/* Primary: Book Appointment — plain color, rounded-sm */}
              <Link
                href="#appointment"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm text-sm font-poppins font-semibold text-white bg-teal-600 hover:bg-teal-700 transition-colors duration-200"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:text-teal-600 hover:bg-teal-50 transition-all duration-200"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 pt-3 pb-5">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="flex items-center px-3 py-3 text-sm font-poppins font-medium text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {link}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-3">
                <Link
                  href="tel:+1234567890"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm text-sm font-poppins font-semibold text-teal-600 bg-teal-50 hover:bg-teal-100 transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  <Phone className="w-4 h-4" />
                  Call Us
                </Link>
                <Link
                  href="#appointment"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm text-sm font-poppins font-semibold text-white bg-teal-600 hover:bg-teal-700 transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="h-16" aria-hidden="true" />
    </>
  );
}
