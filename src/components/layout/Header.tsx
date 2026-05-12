"use client";

import { useState } from "react";
import { CLINIC_INFO } from "@/lib/constants";

const NAV_LINKS = [
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#rehber", label: "Rehber" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="hidden md:block sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-700 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">UD</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-primary-900 text-lg leading-tight">
                {CLINIC_INFO.doctorName}
              </p>
              <p className="text-xs text-gray-500">Diş Kliniği</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-primary-700 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#iletisim"
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-primary-700 text-white text-sm font-semibold rounded-full hover:bg-primary-800 transition-colors"
            >
              Randevu Al
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-primary-700"
              aria-label="Menüyü aç"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200/50 bg-cream">
          <div className="px-4 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-gray-700 hover:text-primary-700 py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#iletisim"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-5 py-3 bg-primary-700 text-white font-semibold rounded-full hover:bg-primary-800 transition-colors"
            >
              Randevu Al
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
