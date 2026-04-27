"use client";

import { STATS, CLINIC_INFO } from "@/lib/constants";
import { trackCTAClick, trackPhoneClick } from "@/components/seo/GTMEvents";

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center bg-cream overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary-400 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-100 border border-primary-200 text-primary-800 text-sm px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              Yeniköy, Sarıyer - İstanbul
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 font-[family-name:var(--font-playfair)]">
              Sağlıklı Gülüşler İçin{" "}
              <span className="text-primary-700">Uzman Diş Hekimliği</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
              Yeniköy&apos;de modern teknoloji ve deneyimli kadromuzla diş
              sağlığınız güvende. Her yaş grubuna özel tedavi planları.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#iletisim"
                onClick={() => trackCTAClick("Randevu Al", "hero")}
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-700 text-white font-bold text-base rounded-full hover:bg-primary-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Randevu Al
                <svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href={`tel:${CLINIC_INFO.phone.replace(/\s/g, "")}`}
                onClick={() => trackPhoneClick(CLINIC_INFO.phone)}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary-700/30 text-primary-800 font-semibold text-base rounded-full hover:bg-primary-50 transition-all"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Bizi Arayın
              </a>
            </div>
          </div>

          {/* Quote Card */}
          <div className="hidden lg:block">
            <div className="bg-primary-700 rounded-2xl p-8 shadow-xl">
              <div className="text-primary-200 text-4xl mb-4">&ldquo;</div>
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                Biz her zaman dişlerin arkasındaki insanı görürüz. Tedaviye
                başlamadan önce sizi dinler, anlar ve size özel en iyi çözümü
                birlikte planlarız.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">UD</span>
                </div>
                <div>
                  <p className="text-white font-semibold">
                    {CLINIC_INFO.doctorName}
                  </p>
                  <p className="text-primary-200 text-sm">Diş Hekimi</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="text-center p-4 bg-cream-dark rounded-xl border border-gray-200/60"
            >
              <p className="text-3xl md:text-4xl font-bold text-primary-800 mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
