"use client";

import { useMemo, useState } from "react";
import { CLINIC_INFO, SERVICES, TESTIMONIALS } from "@/lib/constants";

const TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
];

const TR_DAYS = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
const TR_MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

function buildDateOptions(count = 14) {
  const today = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d;
  });
}

export default function MobileApp() {
  const dates = useMemo(() => buildDateOptions(14), []);
  const [selectedDateIdx, setSelectedDateIdx] = useState(1);
  const [selectedTime, setSelectedTime] = useState<string>("10:00");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[0]?.id ?? ""
  );
  const [search, setSearch] = useState("");

  const selectedDate = dates[selectedDateIdx];
  const selectedService = SERVICES.find((s) => s.id === selectedServiceId);

  const filteredServices = useMemo(() => {
    const q = search.trim().toLocaleLowerCase("tr-TR");
    if (!q) return SERVICES;
    return SERVICES.filter((s) =>
      s.name.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [search]);

  const monthLabel = `${TR_MONTHS[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;

  const whatsappBookingUrl = useMemo(() => {
    const dayName = TR_DAYS[selectedDate.getDay()];
    const dateStr = `${selectedDate.getDate()} ${TR_MONTHS[selectedDate.getMonth()]} ${selectedDate.getFullYear()} ${dayName}`;
    const msg = `Merhaba, randevu almak istiyorum.\n\nTedavi: ${selectedService?.name ?? "Genel Muayene"}\nTarih: ${dateStr}\nSaat: ${selectedTime}`;
    return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
  }, [selectedDate, selectedTime, selectedService]);

  return (
    <div className="md:hidden bg-cream min-h-screen pb-24">
      {/* Top greeting */}
      <header className="px-5 pt-5 pb-1 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-full bg-primary-700 flex items-center justify-center shadow-sm">
            <span className="text-white text-sm font-bold">UD</span>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-primary-400 border-2 border-cream rounded-full" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Günaydın 👋</p>
            <p className="text-sm font-semibold text-gray-900 leading-tight">
              {CLINIC_INFO.doctorName}
            </p>
          </div>
        </div>
        <button
          aria-label="Bildirimler"
          className="relative w-11 h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm active:scale-95 transition"
        >
          <svg
            className="w-5 h-5 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          <span className="absolute top-2.5 right-3 w-2 h-2 bg-accent-coral rounded-full" />
        </button>
      </header>

      {/* Headline */}
      <section className="px-5 pt-4">
        <h1 className="text-[28px] leading-tight font-bold text-gray-900 font-[family-name:var(--font-playfair)]">
          Bugün nasıl hissediyor<wbr />sunuz?
        </h1>
      </section>

      {/* Search */}
      <section className="px-5 mt-4">
        <div className="flex items-center bg-white rounded-2xl px-4 py-3.5 shadow-sm border border-gray-100">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tedavi ara: implant, beyazlatma..."
            className="flex-1 ml-3 outline-none text-sm bg-transparent placeholder:text-gray-400"
          />
          <button
            aria-label="Sesli arama"
            className="ml-2 text-primary-700"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 14a3 3 0 003-3V5a3 3 0 10-6 0v6a3 3 0 003 3z" />
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                d="M19 11a7 7 0 11-14 0M12 18v3"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* Next available appointment */}
      <section className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-gray-900">
            Sıradaki Müsait Randevu
          </h2>
          <a
            href="#randevu"
            className="text-xs font-medium text-primary-700"
          >
            Tümü →
          </a>
        </div>
        <div className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 rounded-2xl p-5 text-white shadow-lg">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute -bottom-12 -left-6 w-32 h-32 bg-white/5 rounded-full" />

          <div className="relative flex items-start gap-3">
            <div className="w-14 h-14 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl">
              🦷
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-base truncate">
                {CLINIC_INFO.doctorName}
              </p>
              <p className="text-xs text-primary-100">
                Diş Hekimi · Yeniköy
              </p>
            </div>
            <a
              href={`tel:${CLINIC_INFO.phone.replace(/\s/g, "")}`}
              aria-label="Klinği ara"
              className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center active:scale-95 transition"
            >
              <svg
                className="w-4 h-4 text-white"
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
            </a>
          </div>

          <div className="relative mt-4 flex gap-2">
            <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-xl px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[10px] text-primary-100 mb-0.5">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Tarih
              </div>
              <p className="text-sm font-semibold">
                {selectedDate.getDate()} {TR_MONTHS[selectedDate.getMonth()].slice(0, 3)},{" "}
                {TR_DAYS[selectedDate.getDay()]}
              </p>
            </div>
            <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-xl px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[10px] text-primary-100 mb-0.5">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Saat
              </div>
              <p className="text-sm font-semibold">{selectedTime}</p>
            </div>
          </div>

          <div className="relative mt-4 flex gap-2">
            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 bg-white text-primary-800 font-semibold rounded-xl text-sm text-center active:scale-95 transition"
            >
              WhatsApp
            </a>
            <a
              href="#randevu"
              className="flex-1 py-2.5 border border-white/40 text-white font-medium rounded-xl text-sm text-center"
            >
              Detay
            </a>
          </div>
        </div>
      </section>

      {/* Services pills */}
      <section className="mt-6">
        <div className="flex items-center justify-between px-5 mb-3">
          <h2 className="text-base font-semibold text-gray-900">
            Popüler Tedaviler
          </h2>
          <a
            href="#hizmetler"
            className="text-xs font-medium text-primary-700"
          >
            Tümü →
          </a>
        </div>

        <div
          className="flex gap-2 overflow-x-auto px-5 pb-2"
          style={{ scrollbarWidth: "none" }}
        >
          {SERVICES.map((s) => {
            const active = s.id === selectedServiceId;
            return (
              <button
                key={s.id}
                onClick={() => setSelectedServiceId(s.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition ${
                  active
                    ? "bg-primary-700 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-200"
                }`}
              >
                {s.name}
              </button>
            );
          })}
        </div>

        {/* Service cards list */}
        <div className="px-5 mt-3 space-y-2.5">
          {filteredServices.slice(0, 3).map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedServiceId(s.id)}
              className="w-full text-left bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm active:scale-[0.99] transition flex items-center gap-3"
            >
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-2xl">
                {s.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">
                  {s.name}
                </p>
                <p className="text-xs text-gray-500 line-clamp-1">
                  {s.description}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <svg
                    className="w-3.5 h-3.5 text-accent-warm"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-xs font-semibold text-gray-700">
                    4.9
                  </span>
                  <span className="text-xs text-gray-400">
                    ({120 + s.id.length * 23} değerlendirme)
                  </span>
                </div>
              </div>
              <svg
                className="w-5 h-5 text-gray-300 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
            </button>
          ))}
        </div>
      </section>

      {/* Doctor profile + booking */}
      <section id="randevu" className="mt-8 bg-white">
        <div className="px-5 pt-6 pb-4 relative overflow-hidden">
          <div className="grid grid-cols-5 gap-3 items-start">
            <div className="col-span-3">
              <div className="inline-flex items-center gap-1 bg-accent-warm/10 text-accent-warm px-2 py-1 rounded-full text-xs font-semibold mb-2">
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                4.9
              </div>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight font-[family-name:var(--font-playfair)]">
                {CLINIC_INFO.doctorName}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {selectedService?.name ?? "Diş Hekimi"}
              </p>
              <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-500">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Yeniköy, Sarıyer
              </div>
            </div>
            <div className="col-span-2 flex justify-end">
              <div className="relative w-28 h-32 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center overflow-hidden">
                <span className="text-6xl">🦷</span>
                <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-white shadow flex items-center justify-center">
                  <span className="text-xs font-bold text-primary-700">UD</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Date picker */}
        <div className="px-5 mt-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Tarih Seç</h3>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              {monthLabel}
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </div>
          <div
            className="flex gap-2 overflow-x-auto pb-2"
            style={{ scrollbarWidth: "none" }}
          >
            {dates.map((d, i) => {
              const active = i === selectedDateIdx;
              return (
                <button
                  key={i}
                  onClick={() => setSelectedDateIdx(i)}
                  className={`flex flex-col items-center justify-center min-w-[3.25rem] py-3 rounded-2xl transition ${
                    active
                      ? "bg-primary-700 text-white shadow-md"
                      : "bg-gray-50 text-gray-700 border border-gray-100"
                  }`}
                >
                  <span
                    className={`text-[10px] font-medium ${active ? "text-primary-100" : "text-gray-500"}`}
                  >
                    {TR_DAYS[d.getDay()]}
                  </span>
                  <span className="text-base font-bold mt-0.5">
                    {d.getDate()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time slots */}
        <div className="px-5 mt-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Saat Seç</h3>
            <span className="text-xs text-gray-500">
              {TIME_SLOTS.length} Slot ›
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((t) => {
              const active = t === selectedTime;
              return (
                <button
                  key={t}
                  onClick={() => setSelectedTime(t)}
                  className={`py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? "bg-primary-700 text-white shadow-md"
                      : "bg-gray-50 text-gray-700 border border-gray-100"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Book button */}
        <div className="px-5 mt-6 pb-6 flex items-center gap-2.5">
          <a
            href={`tel:${CLINIC_INFO.phone.replace(/\s/g, "")}`}
            aria-label="Bizi ara"
            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 active:scale-95 transition"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </a>
          <a
            href={whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3.5 bg-primary-700 text-white font-semibold rounded-2xl text-center text-sm shadow-lg active:scale-[0.98] transition"
          >
            Randevu Al
          </a>
        </div>
      </section>

      {/* Testimonial strip */}
      <section className="mt-6 px-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-gray-900">
            Hasta Yorumları
          </h2>
        </div>
        <div
          className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5"
          style={{ scrollbarWidth: "none" }}
        >
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="min-w-[80%] bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-9 h-9 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center text-xs font-bold">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 leading-tight">
                    {t.name}
                  </p>
                  <p className="text-[11px] text-gray-500">{t.treatment}</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-4">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white/95 backdrop-blur border-t border-gray-200 z-40">
        <div className="flex items-center justify-around py-2 px-2 max-w-md mx-auto">
          <BottomNavItem active label="Ana Sayfa" href="#">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
          </BottomNavItem>
          <BottomNavItem label="Randevu" href="#randevu">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </BottomNavItem>
          <BottomNavItem label="İletişim" href="#iletisim">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </BottomNavItem>
          <BottomNavItem label="Hakkımızda" href="#hakkimizda">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </BottomNavItem>
        </div>
      </nav>
    </div>
  );
}

function BottomNavItem({
  children,
  label,
  href,
  active = false,
}: {
  children: React.ReactNode;
  label: string;
  href: string;
  active?: boolean;
}) {
  return (
    <a
      href={href}
      className={`flex flex-col items-center justify-center flex-1 py-1.5 rounded-2xl transition ${
        active ? "bg-primary-700 text-white" : "text-gray-500"
      }`}
    >
      {children}
      <span
        className={`text-[10px] mt-0.5 font-medium ${active ? "text-white" : "text-gray-500"}`}
      >
        {label}
      </span>
    </a>
  );
}
