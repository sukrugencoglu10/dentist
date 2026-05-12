import { CLINIC_INFO, SERVICES } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="hidden md:block bg-cream-dark border-t border-gray-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">UD</span>
              </div>
              <div>
                <p className="font-bold text-gray-900 text-lg">
                  {CLINIC_INFO.doctorName}
                </p>
                <p className="text-xs text-gray-500">Diş Kliniği</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Yeniköy&apos;de modern diş hekimliği hizmetleri. Deneyimli
              kadromuz ve son teknoloji ekipmanlarımızla diş sağlığınız
              güvende.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gray-900 font-semibold text-base mb-4">
              Hizmetlerimiz
            </h3>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#hizmetler"
                    className="text-sm text-gray-500 hover:text-primary-700 transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gray-900 font-semibold text-base mb-4">
              İletişim
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 text-primary-700 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-gray-500">
                  {CLINIC_INFO.address}, {CLINIC_INFO.district}/{CLINIC_INFO.city}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-primary-700 shrink-0"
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
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\s/g, "")}`}
                  className="text-gray-500 hover:text-primary-700 transition-colors"
                >
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-primary-700 shrink-0"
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
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-gray-500 hover:text-primary-700 transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-gray-900 font-semibold text-base mb-4">
              Çalışma Saatleri
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span className="text-gray-500">Pazartesi - Cuma</span>
                <span className="text-gray-900 font-medium">
                  {CLINIC_INFO.workingHours.weekdays}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500">Cumartesi</span>
                <span className="text-gray-900 font-medium">
                  {CLINIC_INFO.workingHours.saturday}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-500">Pazar</span>
                <span className="text-red-500 font-medium">
                  {CLINIC_INFO.workingHours.sunday}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200/60 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. Tüm hakları
            saklıdır.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-primary-700 transition-colors">
              Gizlilik Politikası
            </a>
            <a href="#" className="hover:text-primary-700 transition-colors">
              KVKK
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
